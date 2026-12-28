/* ==========================================================================
   Nusa Politik — js/pru-ui.js   (v7.3 / v7.4)
   UI Dashboard bagi Sistem PRU/PRN (js/pru.js) dan Kabinet & EXCO (js/kabinet.js):
     - kad status PRU, Dashboard Kempen 14 hari (Tindakan / Final Push / kejutan), kad Janji Manifesto,
       kad Pentadbiran (Tadbir Urus), lencana ADUN / MP / EXCO / Menteri;
     - modal: Pengisytiharan & Pencalonan, Rundingan Kerusi, Manifesto (3 janji) & Peruntukan, Kejutan, Keputusan,
       Lobi Portfolio, Acara Pentadbiran.
   Bergantung pada W.NusaUI (modal, toast, render, esc, fmt) yang didedahkan oleh js/app.js.
   ========================================================================== */
(function (W) {
  'use strict';
  /** v10.0: parti Sarawak (PBB mod penuh; PRS dan lain-lain mod ringan) guna enjin Sarawak yang sama. */
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }
  var PRU = W.MyPolitikPRU, KB = W.MyPolitikKabinet, S = W.MyPolitikSave;
  if (!PRU || !S) { return; }
  var BULAN = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
  var sibuk = false;
  var PK = W.MyPolitikPRK;

  function U() { return W.NusaUI; }
  function esc(s) { return U() ? U().esc(s) : String(s); }
  function fmt(n) { return Number(n || 0).toLocaleString('ms-MY'); }
  function modal(o) { return U().modal(o); }
  function toast(t, j) { if (U()) { U().toast(t, j); } }
  function segarkan() { if (U()) { U().render(); } }
  function tanda(n) { return (n > 0 ? '+' : '') + n; }

  var CSS = '' +
    '.exco-tab{display:flex;gap:4px;border-bottom:2px solid var(--garis,var(--border));margin:8px 0}.exco-tab button{background:none;border:0;padding:6px 10px;font-weight:700;color:var(--muted,inherit);cursor:pointer}.exco-tab button.on{color:var(--text,inherit);border-bottom:3px solid var(--gold);margin-bottom:-2px}' +
    '.exco-tx{border:1px solid var(--garis,var(--border));border-left:4px solid var(--gold);border-radius:8px;padding:8px 10px;margin:6px 0}.exco-tx p{margin:2px 0 4px;font-size:.82rem}.exco-tx small{display:inline-block;background:var(--bg-elev-1);border-radius:6px;padding:1px 6px;margin:2px 4px 2px 0;font-size:.74rem}' +
    '.exco-ip{display:block;height:6px;background:var(--bg-elev-1);border-radius:6px;overflow:hidden;margin:4px 0 2px;max-width:220px}.exco-ip i{display:block;height:100%;background:var(--gold)}' +
    '.pru-hari{display:flex;gap:3px;margin:6px 0 10px}.pru-hari i{flex:1;height:14px;border:2px solid var(--garis,var(--border));border-radius:2px;background:var(--bg-elev-1)}' +
    '.pru-hari i.d{background:var(--red)}.pru-hari i.n{background:var(--gold)}.pru-hari i.f{border-style:dashed}' +
    '.pru-pecah{display:flex;height:26px;border:2px solid var(--garis,var(--border));border-radius:4px;overflow:hidden;margin:6px 0}' +
    '.pru-pecah div{display:flex;align-items:center;justify-content:center;gap:4px;padding:0 4px;color:#fff;font-size:.72rem;font-weight:800;min-width:0;white-space:nowrap;overflow:hidden}' +
    '.pru-pecah div span{overflow:hidden;text-overflow:ellipsis;min-width:0}.pru-pecah div b{flex-shrink:0}' +
    '.pru-pecah-ket{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:.76rem;margin:-2px 0 6px}.pru-pecah-ket i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px;vertical-align:-1px}' +
    '.pru-pecah-ket .anda i{background:#14994F}.pru-pecah-ket .lawan i{background:#C8102E}.pru-pecah-ket .rakan i{background:#555}' +
    '.pru-pecah .anda{background:#14994F}.pru-pecah .lawan{background:#C8102E}.pru-pecah .rakan{background:#555}' +
    '.pru-log{margin:8px 0 0;padding:0;list-style:none;font-size:.8rem}.pru-log li{border-left:4px solid var(--garis,var(--border));padding-left:8px;margin:4px 0;color:var(--text-muted)}' +
    '.pru-final{background:var(--red);color:#fff;border:2px solid var(--garis,#111);padding:6px 10px;font-weight:900;font-size:.8rem;text-transform:uppercase;margin:10px 0 8px;text-align:center}' +
    '.pru-menang{background:#14994F;color:#fff;border:3px solid var(--garis,#111);padding:10px;text-align:center;font-weight:900;font-size:1.1rem;text-transform:uppercase;margin-bottom:8px}' +
    '.pru-nas{display:flex;height:28px;border:2px solid var(--garis,var(--border));border-radius:6px;overflow:hidden;margin:8px 0}.pru-nas div{display:grid;place-items:center;color:#fff;font-size:.72rem;font-weight:800;min-width:0;white-space:nowrap;overflow:hidden}' +
    '.pru-nas .p{background:#C8102E}.pru-nas .r{background:#2B6CB0}.pru-nas .b{background:#555}' +
    '.pru-kalah{background:#555}.pru-ok{color:#14994F;font-weight:800}.pru-ng{color:#D3162F;font-weight:800}' +
    '.pru-jns{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0}.pru-pilih{display:grid;gap:8px;margin:8px 0}' +
    '.pru-pilih label{display:flex;gap:10px;align-items:flex-start;padding:8px 10px;border:2px solid var(--garis,var(--border));border-radius:6px;cursor:pointer;background:var(--bg-elev-2)}' +
    '.pru-pilih label small{display:block;color:var(--text-muted)}.pru-pilih input{margin-top:3px;accent-color:var(--red)}' +
    /* v12.7: panel Kaji Selidik */
    '.pl-kad{border:2px solid var(--garis,var(--border));border-radius:8px;padding:8px 10px;margin:10px 0;background:var(--bg-elev-2)}.pl-kad summary{cursor:pointer;font-weight:800;min-height:32px;display:flex;gap:6px;align-items:flex-start;list-style:none}.pl-kad summary::-webkit-details-marker{display:none}.pl-kad summary::before{content:"▸";flex:none}.pl-kad[open] summary::before{content:"▾"}' +
    '.pl-sum{display:inline-flex;flex-direction:column;gap:2px;vertical-align:top}.pl-sum__r{font-weight:600;font-size:.78rem;color:var(--text-muted)}.pl-sum__r .pl-st{font-size:.7rem;padding:0 8px}.pl-kad[open] .pl-sum__r{display:none}' +
    '.pl-meta{font-size:.75rem;color:var(--text-muted);margin:2px 0 6px}.pl-atas{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:4px 0}' +
    '.pl-st{display:inline-block;padding:2px 10px;border:2px solid var(--garis,#111);border-radius:999px;font-weight:900;font-size:.78rem;color:#fff}.pl-st--Selamat{background:#14994F}.pl-st--Marginal{background:#C98A00}.pl-st--Ketinggalan{background:#C8102E}' +
    '.pl-bar{display:flex;height:22px;border:2px solid var(--garis,var(--border));border-radius:4px;overflow:hidden;margin:6px 0 2px}.pl-bar i{display:grid;place-items:center;font:800 .68rem/1 system-ui;font-style:normal;color:#fff;white-space:nowrap;overflow:hidden;min-width:0}' +
    '.pl-bar .a{background:#14994F}.pl-bar .r{background:#555}.pl-bar .l{background:#C8102E}.pl-bar .u{background:repeating-linear-gradient(45deg,#9AA0AA 0 6px,#B8BDC6 6px 12px);color:#111}' +
    '.pl-swing{font-size:.8rem;margin:2px 0 8px}.pl-spark{display:flex;align-items:flex-end;gap:2px;height:26px;margin:2px 0 8px}.pl-spark i{flex:1;background:#14994F;opacity:.75;border-radius:2px 2px 0 0}' +
    '.pl-demo{display:grid;grid-template-columns:auto 1fr auto;gap:4px 8px;align-items:center;font-size:.8rem}.pl-demo .pl-m{height:8px;border-radius:4px;background:#C8102E;overflow:hidden}.pl-demo .pl-m b{display:block;height:100%;background:#14994F}.pl-demo .pl-m--u{background:rgba(128,128,128,.25)}.pl-demo .pl-m--u b{background:repeating-linear-gradient(45deg,#9AA0AA 0 6px,#B8BDC6 6px 12px)}' +
    '.wr-stat{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:6px 0 8px}.wr-stat div{border:2px solid var(--garis,var(--border));border-radius:6px;padding:4px 8px;font-size:.75rem;background:var(--bg-elev-1)}.wr-stat b{display:block;font-size:1rem}' +
    '.wr-zon{display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}.wr-z{border:2px solid var(--garis,var(--border));border-radius:8px;padding:8px;background:var(--bg-elev-1)}.wr-z--3{border-color:#C8102E}' +
    '.wr-z h4{margin:0;font-size:.9rem;display:flex;justify-content:space-between;gap:6px;align-items:center}.wr-hs{font-size:.68rem;font-weight:800;border-radius:999px;padding:1px 8px;color:#fff;white-space:nowrap}.wr-hs--1{background:#14994F}.wr-hs--2{background:#C98A00}.wr-hs--3{background:#C8102E}' +
    '.wr-kh{display:flex;height:10px;border-radius:5px;overflow:hidden;margin:6px 0 2px;background:#C8102E}.wr-kh b{background:#14994F}.wr-meta{display:flex;justify-content:space-between;font-size:.72rem;color:var(--text-muted);margin-bottom:6px}' +
    '.wr-log{margin:8px 0 0;padding:0;list-style:none;font-size:.75rem}.wr-log li{border-left:3px solid var(--garis,var(--border));padding-left:6px;margin:3px 0;color:var(--text-muted)}' +
    '.v78{border:2px dashed var(--border);border-radius:10px;padding:8px 10px;margin:8px 0}.v78 h3{margin:0 0 6px;font-size:.92rem}.v78-btn{display:flex;flex-wrap:wrap;gap:6px}' +
    '.v78-tick{font-family:ui-monospace,monospace;font-size:.76rem;background:#111;color:#fff;border-radius:8px;padding:6px 8px;line-height:1.55;margin:8px 0}.v78-tick b{color:#ffd23f}' +
    '.pl-demo small{color:var(--text-muted);grid-column:2/4;margin-top:-3px}.pl-amaran{background:#FFF2A8;color:#111;border:2px solid #C98A00;border-radius:6px;padding:6px 8px;font-size:.8rem;margin:8px 0 0;font-weight:700}';
  (function () { var s = W.document.createElement('style'); s.textContent = CSS; W.document.head.appendChild(s); })();

  function bar(label, nilai, bahaya, teks) {
    nilai = Math.max(0, Math.min(100, Math.round(nilai)));
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + esc(teks || (nilai + '%')) + '</b></div>' +
      '<div class="progress progress--sm' + (bahaya ? ' progress--danger' : '') + '" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + nilai + '"><div class="progress__bar" style="width:' + nilai + '%"></div></div></div>';
  }
  function pecahHtml(pk) {
    /* v16.51 (baris 169, 171): nama parti lawan tidak dijenamakan semula (dahulu UMNO bertukar menjadi parti pemain) */
    /* v15.09: label + peratus sebaris (dahulu display:grid meletakkan peratus pada baris kedua yang terpotong); segmen sempit: peratus sahaja */
    return '<div class="pru-pecah">' + pk.map(function (x) { var lbl = x.nama.replace(/ \((?!Bebas)[^)]+\)$/, ''); return '<div class="' + x.ke + '"' + (x.ke === 'anda' ? '' : ' data-jenama-skip') + ' style="width:' + Math.max(10, x.nilai) + '%" title="' + esc(x.nama + ' ' + Math.round(x.nilai) + '%') + '">' + (x.nilai >= 20 ? '<span>' + esc(lbl) + '</span> ' : '') + '<b>' + Math.round(x.nilai) + '%</b></div>'; }).join('') + '</div>' +
      '<div class="pru-pecah-ket">' + pk.map(function (x) { return '<span class="' + x.ke + '"' + (x.ke === 'anda' ? '' : ' data-jenama-skip') + '><i></i>' + esc(x.nama) + ' <b>' + Math.round(x.nilai) + '%</b></span>'; }).join('') + '</div>';
  }
  function fx(r) { return r ? '<span class="badge badge--gold">' + esc(r) + '</span>' : ''; }

  /* ---------------------------------------------------------------- KAD */
  function ringkasKesan(t) {
    var h = [];
    if (t.dana) { h.push('−RM ' + fmt(t.dana)); }
    if (t.jentera) { h.push('Jentera ' + (t.jentera > 0 ? '+' : '') + t.jentera + '%'); }
    if (t.gain && t.gain[1] > 0) { h.push('Sokongan +' + t.gain[0] + '–' + t.gain[1] + '%'); }
    if (t.hasil) { h.push('Dana +RM ' + fmt(t.hasil[0]) + '–' + fmt(t.hasil[1])); }
    if (t.stress) { h.push('Stress ' + tanda(t.stress)); }
    if (t.risiko) { h.push('Risiko ' + (t.jenisRisiko === 'sprm' ? 'siasatan SPRM' : 'fitnah') + ' ' + Math.round(t.risiko * 100) + '%'); }
    return h.join(' · ');
  }
  /* ---------- v14.78: Hari Penamaan, debat, tokoh, undi awal, perbelanjaan, hari mengundi ---------- */
  var V78 = PRU.CONFIG.V78;
  var HARI_M = { sabtu: 'Sabtu (hujung minggu)', kerja: 'Hari bekerja (cuti umum diisytihar)' }, CUACA = { cerah: '☀️ Cerah', hujan: '🌧️ Hujan petang' };
  function b78(act, label, sebab) { return '<button type="button" class="btn btn--sm btn--ghost" data-pru="v78" data-act="' + act + '"' + (sebab ? ' disabled title="' + esc(sebab) + '"' : '') + '>' + label + '</button>'; }
  function panel78(ck) {
    var v = ck.v78; if (!v) { return ''; }
    var st = v.status, m = v.mengundi, h = '';
    if (!st.penamaan) {
      var P0 = V78.PENAMAAN;
      h += '<div class="v78"><h3>📝 Hari Penamaan Calon</h3><p class="note" style="margin:0 0 6px"><span>Kertas penamaan dan deposit diserahkan.</span> <span>Tempoh bantahan 1 jam: pilih satu sebelum hari pertama kempen.</span></p><div class="v78-btn">' +
        b78('penamaan:bantah', '⚖️ Bantah kertas lawan (' + P0.bantah.ap + ' AP)', null) + b78('penamaan:arak', '🎺 Perarakan penyokong', null) + b78('penamaan:sederhana', '🙏 Penamaan sederhana', null) + '</div>' +
        '<p class="note" style="margin:6px 0 0"><span>Bantahan: ' + Math.round(P0.bantah.tolak * 100) + '% satu kertas ditolak (3-penjuru jadi 1-lawan-1); ' + Math.round(P0.bantah.semua * 100) + '% menang tanpa bertanding (1-lawan-1).</span> <span>Perarakan: jentera +' + P0.arak.jentera + '%, sokongan +' + P0.arak.vs + '%, ' + Math.round(P0.arak.gaduh * 100) + '% pergaduhan.</span></p></div>';
    }
    h += '<div class="v78"><h3>🎯 Tindakan khas kempen</h3><div class="v78-btn">' +
      b78('debat', '🎙️ Debat calon' + (v.debat ? ' ✓' : ''), st.debat) + b78('tokoh', '⭐ Jemput tokoh' + (v.tokoh ? (v.tokoh.setuju ? ' ✓' : ' ✗') : ''), st.tokoh) +
      (m.undiAwal >= V78.AWAL.kemMin ? b78('kem', '🪖 Lawatan kem (' + V78.AWAL.kem.ap + ' AP)' + (v.lawatKem ? ' ✓' : ''), st.kem) : '') + b78('balik', '🚌 Balik mengundi (RM ' + fmt(V78.BALIK.dana) + ')' + (v.balik ? ' ✓' : ''), st.balik) + '</div>' +
      '<p class="note" style="margin:6px 0 0"><span>Undi awal (tentera / polis): ' + m.undiAwal + '% pengundi, dikunci pada hari ke-' + V78.AWAL.hari + '.</span> <span>Debat: hari ke-' + V78.DEBAT.hariMin + ' hingga ke-' + V78.DEBAT.hariMaks + '.</span></p>' +
      bar('Perbelanjaan kempen (had Akta Kesalahan Pilihan Raya 1954)', m.belanja / m.had * 100, m.belanja > m.had, 'RM ' + fmt(m.belanja) + ' / ' + fmt(m.had)) +
      (m.belanja > m.had ? '<p class="note pru-ng">⚠️ Perbelanjaan melebihi had: risiko petisyen pilihan raya jika anda menang.</p>' : '') + '</div>';
    return h;
  }
  function kadMengundi(m, tanpaButang) {
    if (!m || m.tanpaBertanding) { return m && m.tanpaBertanding ? '<p class="note">🏆 Anda menang tanpa bertanding. Tiada pengundian di kawasan anda.</p>' : ''; }
    return '<div class="v78"><h3>🗳️ Hari mengundi</h3><div class="kv"><span>Hari</span><b>' + esc(HARI_M[m.hari]) + '</b></div><div class="kv"><span>Cuaca</span><b>' + esc(CUACA[m.cuaca]) + '</b></div>' +
      '<div class="kv"><span>Unjuran keluar mengundi</span><b>' + m.turnout + '%</b></div><div class="kv"><span>PACA (ejen tempat mengundi & mengira)</span><b>' + (m.paca ? '✓ Mencukupi' : '✗ Tidak mencukupi') + '</b></div>' +
      (tanpaButang ? '' : m.arahan ? '<p class="note">Arahan jentera: <b>' + esc({ gerak: '🚐 Gerak keluar mengundi', paca: '🧾 PACA penuh', biasa: '☕ Biar semula jadi' }[m.arahan]) + '</b></p>' :
        '<p class="note" style="margin:6px 0">Arahan jentera hari mengundi (pilih satu):</p><div class="v78-btn">' + b78('arahan:gerak', '🚐 Gerak keluar mengundi (RM ' + fmt(m.kos.gerak) + ')', null) + b78('arahan:paca', '🧾 PACA penuh (RM ' + fmt(m.kos.paca) + ')', null) + b78('arahan:biasa', '☕ Biar semula jadi', null) + '</div>') + '</div>';
  }
  async function aksi78(act) {
    if (sibuk) { return; }
    var r = null, x = act.split(':');
    if (x[0] === 'penamaan') { r = PRU.penamaan(x[1]); }
    else if (x[0] === 'arahan') { r = PRU.arahanMengundi(x[1]); }
    else if (x[0] === 'kem') { r = PRU.lawatKem(); }
    else if (x[0] === 'balik') { r = PRU.balikMengundi(); }
    else if (x[0] === 'debat') {
      var D = V78.DEBAT.pilihan, ck = PRU.keadaanKempen(S.loadPlayer()), prf = ck ? ck.profil : '';
      var id = await modal({ tajuk: '🎙️ Debat calon', isi: '<p class="note">Kejayaan bergantung pada Reputasi, bonus debat (Pendidikan / Bahasa Inggeris) dan Stres.</p><ul class="acara__pil">' +
        (W.NusaMini3D && W.NusaMini3D.guna() ? opsi('studio', '📺 Pergi ke studio TV', '<span>Mini game 3D: tiga topik. Hasil ikut persembahan anda.</span>', true) : '') +
        ['fakta', 'serang', 'rakyat'].map(function (k) { var c = D[k], mm = c.profil && c.profil[prf]; return opsi(k, esc(c.nama), '<span>' + Math.round(c.p * 100) + '% asas</span> · <span>berjaya +' + c.jaya + '%</span> · <span>gagal ' + c.gagal + '%</span>' + (mm ? ' · <span>×' + mm + ' kawasan ini</span>' : ''), true); }).join('') +
        opsi('tolak', esc(D.tolak.nama), '<span>Sokongan ' + D.tolak.vs + '% ("lari debat")</span>' + (prf === 'URBAN' ? ' · <span>Reputasi ' + D.tolak.repBandar + ' (tular di bandar)</span>' : ''), true) + '</ul>', butang: [] });
      if (!id) { return; } if (id === 'studio') { var tv = await W.NusaMini3D.debatTV(prf, 'pru'); if (!tv) { return; } r = PRU.debat(tv.k, { nilai: tv.nilai }); if (W.MyPolitikUndo) { W.MyPolitikUndo.rawak(); } } else { r = PRU.debat(id); }
    } else if (x[0] === 'tokoh') {
      var T = V78.TOKOH, ck2 = PRU.keadaanKempen(S.loadPlayer()), v = ck2 ? ck2.v78 : {};
      var id2 = await modal({ tajuk: '⭐ Jemput tokoh turun padang', isi: '<p class="note">Sekali sahaja. Peluang tokoh bersetuju lebih tinggi di kerusi Marginal dan jika Kesetiaan AJK tinggi. Semua tokoh ialah watak rekaan.</p><ul class="acara__pil">' +
        opsi('presiden', esc(T.presiden.nama), '<span>Sokongan +' + T.presiden.vs + '%</span> · <span>Kesetiaan AJK ' + T.presiden.ajk + ' (terhutang budi)</span>', !v.presiden) +
        opsi('sayap', esc(T.sayap.nama), '<span>Sokongan +' + T.sayap.vs + '%</span> · <span>jentera +' + T.sayap.jentera + '%</span>', true) +
        opsi('gabungan', esc(T.gabungan.nama), '<span>Sokongan +' + T.gabungan.vs + '%</span> · <span>perlu hubungan gabungan ' + T.gabungan.hubungan + '+ (kini ' + (v.hubungan || 0) + ')</span>', (v.hubungan || 0) >= T.gabungan.hubungan) + '</ul>', butang: [] });
      if (!id2) { return; } r = PRU.jemputTokoh(id2);
    }
    if (!r) { return; }
    toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); segarkan();
  }
  function kiraanHtml(kp) {
    if (!kp.kiraan || !kp.kiraan.length) { return ''; }
    return '<div class="v78-tick">' + kp.kiraan.map(function (x) {
      return x.awal ? x.masa + ' · <span>Undi awal dikira</span> · <b>' + x.anda + '%</b> · ' + x.lawan + '%' : x.masa + ' · <span>Saluran ' + x.saluran + '/' + x.jumlah + '</span> · <b>' + x.anda + '%</b> · ' + x.lawan + '%';
    }).join('<br>') + '</div>';
  }
  function info78(kp) {
    if (kp.tanpaBertanding) { return '<p style="text-align:center;font-size:.9rem">🏆 Menang tanpa bertanding: kertas penamaan lawan ditolak pada Hari Penamaan.</p>'; }
    var h = kiraanHtml(kp);
    if (kp.turnout) { h += '<div class="kv"><span>Keluar mengundi</span><b>' + kp.turnout + '%</b></div><div class="kv"><span>Undi rosak</span><b>' + kp.undiRosak + '%</b></div>' + (kp.undiAwal ? '<div class="kv"><span>Undi awal</span><b>' + kp.undiAwal + '%</b></div>' : ''); }
    if (kp.kiraSemula) {
      var ks = kp.kiraSemula;
      h += '<p class="note">⚖️ ' + (!ks.dipohon ? esc(ks.sebab) : (ks.oleh === 'lawan' ? 'Pihak lawan memohon kiraan semula.' : 'PACA anda memohon kiraan semula.') + ' ' + (ks.terbalik ? 'Keputusan TERBALIK selepas kiraan semula!' : ks.berubah ? 'Majoriti berubah sedikit.' : 'Keputusan kekal.')) + '</p>';
    }
    if (kp.belanja) { h += '<div class="kv"><span>Perbelanjaan kempen</span><b class="' + (kp.lebihHad ? 'pru-ng' : '') + '">RM ' + fmt(kp.belanja) + ' / ' + fmt(kp.had) + '</b></div><p class="note">🧾 Serahkan penyata perbelanjaan dalam 31 hari (tab Tindakan).</p>'; }
    return h;
  }
  function kadKempen(p, ck) {
    var a = ck.aktif, h = '<section class="card pru-kempen"><h2 class="card__title" style="margin:0 0 4px">🗳️ Kempen · ' + esc(a.kerusi ? a.kerusi.nama : '') + ' (' + (a.candidateType === 'DUN' ? 'DUN' : 'Parlimen') + ') ' + ck.ikonProfil + ' ' + esc(ck.profilNama) + lencanaKekuatan(ck.kekuatan) + '</h2>';
    h += '<p class="note">Hari <b>' + ck.hariSemasa + '/14</b> · ' + (a.isThreeCorneredFight ? '<b class="pru-ng">⚠️ Pertandingan 3-penjuru</b>' : 'Pertandingan 1-lawan-1') + ' · Populariti parti ' + a.partiPopulariti + '%</p>';
    h += '<div class="pru-hari" aria-hidden="true">';
    for (var i = 0; i < 14; i++) { h += '<i class="' + (i < ck.hariSemasa ? 'd' : i === ck.hariSemasa ? 'n' : '') + (i >= 12 ? ' f' : '') + '"></i>'; }
    h += '</div>' + pecahHtml(ck.pecahan);
    h += bar('Sokongan pengundi', a.voterSupport, a.voterSupport < 30) + bar('Dana kempen', Math.min(100, a.campaignFunds / 100), a.campaignFunds < 1500, 'RM ' + fmt(a.campaignFunds)) + bar('Tenaga jentera', a.jentera, a.jentera < 40) + bar('Stress', p.stress || 0, (p.stress || 0) >= 60);
    h += '<p class="note" style="margin-top:6px">📜 ' + ck.janji.map(function (j) { return esc(j.ikon + ' ' + j.nama); }).join(' · ') + '</p>';
    h += panel78(ck);   // v14.78
    if (ck.kejutan) { h += '<button type="button" class="btn btn--primary btn--block" data-pru="kejutan">⚡ Kejutan Kempen hari ke-' + ck.kejutan.hari + ': ' + esc(ck.kejutan.tajuk) + '</button>'; }
    else if (ck.hariBaki <= 0) { h += kadMengundi(ck.v78 && ck.v78.mengundi) + '<button type="button" class="btn btn--primary btn--block" data-pru="selesai">🗳️ ' + (ck.v78 && ck.v78.mengundi.tanpaBertanding ? 'Lihat Keputusan' : 'Hari Mengundi: Lihat Keputusan') + '</button>'; }
    else {
      if (ck.hariFinal) { h += '<div class="pru-final">🚨 War Room · Hari ' + (ck.hariSemasa + 1) + ' · Final Push dibuka (satu sehari, risiko berganda jika diulang)</div><div class="choice-list">' + ck.final.map(btnTindak).join('') + '</div><p class="note" style="margin:10px 0 4px">Tindakan biasa:</p>'; }
      h += '<div class="choice-list">' + ck.biasa.map(btnTindak).join('') + (W.MyPolitikFBNUI ? W.MyPolitikFBNUI.butangKempen(p) : '') + '</div>' + (W.NusaCeramah3D ? W.NusaCeramah3D.togol() : '');   // v13.15: Friends of BN; v16.04: togol ceramah 3D
    }
    if (a.log && a.log.length) { h += '<ul class="pru-log">' + a.log.slice(0, 4).map(function (l) { return '<li><b>Hari ' + l.hari + ':</b> ' + esc(l.teks) + '</li>'; }).join('') + '</ul>'; }
    h += kadPolling(ck.polling) + kadWarRoom(ck.warRoom, p);                   // v13.0: panel analisis selepas butang tindakan (mudah alih)
    return h + '</section>';
  }
  /* v13.0: Kaji Selidik dan War Room tertutup secara lalai dengan ringkasan satu baris; pilihan buka/tutup diingati dalam sesi. */
  var panelBuka = (function () { try { return JSON.parse(W.sessionStorage.getItem('nusa_panel_kempen') || '{}') || {}; } catch (e) { return {}; } })();
  W.document.addEventListener('toggle', function (ev) {
    var d = ev.target; if (!d || !d.getAttribute || !d.getAttribute('data-panel')) { return; }
    panelBuka[d.getAttribute('data-panel')] = d.open;
    try { W.sessionStorage.setItem('nusa_panel_kempen', JSON.stringify(panelBuka)); } catch (e) { /* abaikan */ }
  }, true);
  function bukaAttr(kunci) { return panelBuka[kunci] ? ' open' : ''; }
  /** v12.7: panel Kaji Selidik Pilihan Raya (js/polling.js). */
  function kadPolling(k) {
    if (!k) { return ''; }
    var st = k.seatStatus, kls = st.split('/')[0], s = k.semasa, pj = k.projectedVoteShare;
    var seg = function (c, n, t) { return n > 0 ? '<i class="' + c + '" style="width:' + n + '%" title="' + esc(t) + ' ' + n + '%">' + (n >= 9 ? Math.round(n) + '%' : '') + '</i>' : ''; };
    var mx = Math.max.apply(null, k.sejarah.map(function (x) { return x.anda; }).concat([55])), mn = Math.min.apply(null, k.sejarah.map(function (x) { return x.anda; }).concat([45]));
    var h = '<details class="pl-kad" data-panel="polling"' + bukaAttr('polling') + '><summary><span class="pl-sum"><span class="pl-sum__t">📊 Kaji Selidik Pilihan Raya</span><span class="pl-sum__r"><span class="pl-st pl-st--' + kls + '">' + esc(st) + '</span> <span>Anda ' + pj.anda + '%</span> <span>· Atas pagar ' + k.undecidedVoters + '%</span></span></span></summary>' +
      '<p class="pl-meta">' + esc(k.peninjau) + ' (rekaan) · Hari ' + k.hari + ' · margin ralat ±' + k.moe + '</p>' +
      '<div class="pl-atas"><span class="pl-st pl-st--' + kls + '">' + esc(st) + '</span><span><span>Unjuran undi:</span> <b>Anda ' + pj.anda + '%</b>' + (pj.rakan ? ' <span>· Rakan ' + pj.rakan + '%</span>' : '') + ' <span>· Lawan ' + pj.lawan + '%</span></span></div>' +
      '<div class="pl-bar" role="img" aria-label="Tinjauan hari ini">' + seg('a', s.anda, 'Anda') + seg('r', s.rakan, 'Rakan') + seg('u', s.atasPagar, 'Atas pagar') + seg('l', s.lawan, 'Lawan') + '</div>' +
      '<p class="pl-swing"><span>Swing sejak hari pertama:</span> <b class="' + (k.swing >= 0 ? 'pru-ok' : 'pru-ng') + '">' + (k.swing >= 0 ? '▲ +' : '▼ ') + k.swing + ' mata</b> <span>· Atas pagar</span> <b>' + k.undecidedVoters + '%</b></p>';
    if (k.sejarah.length > 2) { h += '<div class="pl-spark" aria-hidden="true">' + k.sejarah.map(function (x) { return '<i style="height:' + Math.max(8, (x.anda - mn) / Math.max(1, mx - mn) * 100) + '%" title="Hari ' + x.hari + ': ' + x.anda + '%"></i>'; }).join('') + '</div>'; }
    h += '<div class="pl-demo">' + k.demografi.map(function (d) {
      var nilai = d.kod === 'pagar' ? d.atasPagar + '%' : Math.round(d.anda) + '%';
      return '<span><span aria-hidden="true">' + d.ikon + '</span> <span>' + esc(d.nama) + '</span></span>' + (d.kod === 'pagar' ? '<span class="pl-m pl-m--u"><b style="width:' + d.atasPagar + '%"></b></span>' : '<span class="pl-m" title="Anda ' + d.anda + '% lawan ' + Math.round((100 - d.anda) * 10) / 10 + '%"><b style="width:' + d.anda + '%"></b></span>') + '<b>' + nilai + '</b><small>' + esc(d.cenderung) + '</small>';
    }).join('') + '</div>';
    if (st === 'Marginal/Sengit') { h += '<p class="pl-amaran">⚠️ Kerusi sengit. Tumpukan dana dan jentera pada tindakan yang sesuai dengan kawasan ini sebelum Hari Mengundi.</p>'; }
    return h + '<p class="pl-meta" style="margin-top:8px">Anggaran simulasi. Setiap tindakan kempen mengurangkan pengundi atas pagar dan mengecilkan margin ralat.</p></details>';
  }
  /** v12.8: Bilik Gerakan (War Room): tenaga jentera, dana operasi, keletihan, zon dan penghantaran jentera (js/warroom.js). */
  var namaDiminta = null;
  function kadWarRoom(w, p) {
    if (!w) { return ''; }
    var a = PRU.getPRU(p).aktif, kunci = (a && a.kerusi ? a.kerusi.nama : '') + '|' + (a && a.candidateType);
    if (w.perluNama && namaDiminta !== kunci && W.MyPolitikWarRoom && W.MyPolitikWarRoom.cariNama) {        // nama DM / DUN sebenar (tak segerak)
      namaDiminta = kunci;
      W.MyPolitikWarRoom.cariNama(p, a).then(function (ls) { if (PRU.namakanZon(ls)) { segarkan(); } }, function () { PRU.namakanZon([]); });
    }
    var lemah = w.zon.filter(function (z) { return z.machineryPresence < 45; }).length;
    var h = '<details class="pl-kad" data-panel="warroom"' + bukaAttr('warroom') + '><summary><span class="pl-sum"><span class="pl-sum__t">🎯 Bilik Gerakan (War Room)</span><span class="pl-sum__r"><span>Tenaga ' + w.partyMachineryPoints + '/100</span> <span>· Keletihan ' + w.burnout + '%</span>' + (lemah ? ' <span class="pru-ng">· ' + lemah + ' zon dikuasai lawan</span>' : '') + '</span></span></summary>' +
      '<div class="wr-stat"><div><span>Tenaga jentera</span><b>' + w.partyMachineryPoints + '/100</b></div><div><span>Dana operasi</span><b>RM ' + fmt(w.campaignBudget) + '</b></div>' +
      '<div><span>Keletihan kempen</span><b class="' + (w.burnout >= 30 ? 'pru-ng' : '') + '">' + w.burnout + '%</b></div><div><span>Keberkesanan kempen</span><b class="' + (w.faktor < 1 ? 'pru-ng' : 'pru-ok') + '">' + Math.round(w.faktor * 100) + '%</b></div></div>' +
      '<p class="pl-meta">Hantar jentera: −' + w.kos.jentera + ' tenaga, −RM ' + fmt(w.kos.dana) + ' · baki hari ini ' + Math.max(0, w.hantarBaki) + '. Jika tenaga tidak cukup, keletihan kempen naik.</p>' +
      (w.zon.length && w.zon.every(function (z) { return !z.boleh && z.sebab === w.zon[0].sebab; }) ? '<p class="pl-meta pru-ng">' + esc(w.zon[0].sebab) + '</p>' : '') + '<div class="wr-zon">';
    w.zon.forEach(function (z) {
      h += '<div class="wr-z wr-z--' + z.hotspotLevel + '"><h4><span>' + esc(z.zoneName) + '</span><span class="wr-hs wr-hs--' + z.hotspotLevel + '">Tentangan ' + esc(z.hotspotNama) + '</span></h4>' +
        '<div class="wr-kh" role="img" aria-label="Kehadiran jentera ' + z.machineryPresence + '%"><b style="width:' + z.machineryPresence + '%"></b></div>' +
        '<div class="wr-meta"><span>Jentera kita ' + z.machineryPresence + '% · ' + esc(z.status) + '</span><span>Sokongan tempatan ' + z.localSupport + '%</span></div>' +
        '<button type="button" class="btn btn--sm btn--block" data-pru="jentera" data-i="' + z.i + '"' + (z.boleh ? '' : ' disabled title="' + esc(z.sebab) + '"') + '>🚩 Hantar Jentera UMNO</button></div>';
    });
    h += '</div>';
    if (w.log.length) { h += '<ul class="wr-log">' + w.log.map(function (l) { return '<li><b>Hari ' + l.hari + ':</b> ' + esc(l.teks) + '</li>'; }).join('') + '</ul>'; }
    return h + '<p class="pl-meta" style="margin-top:8px">Zon tentangan Sederhana dan Tinggi diserang lawan setiap hari. Kehadiran jentera 60% ke atas menangkis serangan. Anggaran simulasi.</p></details>';
  }
  function hantarJentera(i) {
    if (sibuk) { return; }
    var r = PRU.hantarJentera(i);
    toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.habis ? 'ralat' : 'ok') : 'ralat'); segarkan();
  }
  function btnTindak(t) {
    return '<button type="button" class="choice" data-pru="tindak" data-id="' + esc(t.id) + '"' + (t.boleh ? '' : ' disabled') + '><span class="choice__title">' + t.ikon + ' ' + esc(t.nama) +
      (t.pengganda && t.pengganda !== 1 ? ' <span class="badge ' + (t.pengganda > 1 ? 'badge--gold' : 'badge--red') + '">×' + t.pengganda + '</span>' : '') + '</span><span class="choice__fx">' + fx(ringkasKesan(t)) + '</span>' +
      (t.ulang && t.ulang < 1 ? '<span class="choice__desc" style="color:var(--warning, #d98b06)">Ulangan: kesan ' + Math.round(t.ulang * 100) + '%</span>' : '') +   // v14.57
      (t.boleh ? '' : '<span class="choice__desc" style="color:var(--danger)">' + esc(t.sebab) + '</span>') + '</button>';
  }
  function kadPRU(p) {
    var r = PRU.ringkasan(p), a = r.aktif, h = '';
    if (!a) {
      var bl = r.bulanKePRU;
      var tek = (r.semuaStatus || []).map(function (s) { return '<b>' + (s.jenis === 'ADUN' ? 'ADUN' : 'Ahli Parlimen') + ' ' + esc(s.kerusi) + '</b>'; }).join(' + ');
      tek = tek ? tek + ' · ' : '';
      h = '<div class="banner' + (bl <= 12 && bl >= 0 ? ' banner--gold' : '') + '"><strong>🗳️ ' + (r.jenisPBB === 'PRU' ? 'PRU' : r.jenisPBB === 'PRN' ? (p.pru && p.pru.prnSatu ? 'PRN ' + esc(p.pru.prnSatu.negeri) : SW(p.parti) ? 'PRN Sarawak' : 'PRN Sabah') : 'PRU/PRN') + ': ' + BULAN[(r.bulanPRU || 1) - 1] + ' ' + r.tahunPRU + '</strong>' + tek +
        (bl > 0 ? bl + ' bulan lagi' : 'Bila-bila masa') + ' · kawasan ' + r.ikonProfil + ' ' + esc(r.profilNama) + '. Kelayakan: DUN ' + (r.kelayakan.DUN.boleh ? '✓' : '✗ (IP ' + r.kelayakan.DUN.ipMin + ' + jawatan)') + ', Parlimen ' + (r.kelayakan.PARLIMEN.boleh ? '✓' : '✗ (IP ' + r.kelayakan.PARLIMEN.ipMin + ' + Ketua Bahagian)') + '.</div>';
      h += W.MyPolitikFBNUI ? W.MyPolitikFBNUI.notaKuota(p) : '';                     // v13.15: kuota Friends of BN
      return h;
    }
    if (a.fasa === 'kempen') { return kadKempen(p, PRU.keadaanKempen(p)); }
    if (a.fasa === 'keputusan') { return '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🗳️ Keputusan Pilihan Raya</h2><p class="note">Hari mengundi telah selesai.</p><button type="button" class="btn btn--primary btn--block" data-pru="keputusan">Lihat Keputusan</button></section>'; }
    return '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🗳️ Pilihan Raya Diisytiharkan</h2><p class="note">Fasa: <b>' + ({ isytihar: 'Pencalonan', calon: 'Pencalonan', runding: 'Rundingan kerusi', manifesto: 'Manifesto & peruntukan' }[a.fasa] || a.fasa) + '</b>. Bulan tidak boleh dimajukan sehingga pilihan raya selesai.</p>' +
      '<button type="button" class="btn btn--primary btn--block" data-pru="buka">Teruskan</button>' +
      (a.fasa === 'runding' || a.fasa === 'manifesto' || a.fasa === 'calon' ? '<button type="button" class="btn btn--ghost btn--block" style="margin-top:8px" data-pru="tarik">Tarik diri (tidak bertanding)</button>' : '') + '</section>';
  }
  function kadJanji(p) {
    var j = PRU.janjiStatus(p);
    if (!j) { return ''; }
    var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">📜 Janji Manifesto' + (j.dinilai ? ' (telah dinilai)' : '') + '</h2>';
    if (j.dinilai) { return h + '<p class="note">' + esc(j.hasil && j.hasil.ringkas ? j.hasil.ringkas.join(' · ') : '') + '</p></section>'; }
    h += '<p class="note">Dinilai dalam <b>' + j.baki + ' bulan</b>. Belanjakan Dana untuk memajukan janji; pentadbir kerajaan juga menyumbang kemajuan bulanan. Kemajuan ≥ 60% dianggap ditunai.</p>';
    j.senarai.forEach(function (x) {
      h += bar(x.ikon + ' ' + x.nama, x.kemajuan, x.kemajuan < 30) + '<div style="margin:-2px 0 8px"><button type="button" class="btn btn--sm" data-pru="janji" data-id="' + esc(x.id) + '"' + (x.kemajuan >= 100 ? ' disabled' : '') + '>Majukan (−RM ' + fmt(x.kosMaju || x.kos * 2) + ', +34%)</button></div>';
    });
    return h + '</section>';
  }
  /** v8.16: terangkan kenapa tiada tetingkap lobi (parti pembangkang penggal ini, atau peluang telah digunakan). */
  function kadTiadaLobi(p) {
    var pr = PRU.getPRU(p), st = [pr.status, pr.statusKedua].filter(function (x) { return x && x.kerajaan !== undefined; });
    if (!st.length || pr.nasional) { return ''; }
    var ada = st.some(function (x) { return x.kerajaan; });
    return '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏛️ Lobi Portfolio Kerajaan</h2><p class="note">' +
      (ada ? 'Peluang lobi penggal ini telah digunakan. Lobi dibuka semula selepas pilihan raya akan datang jika parti membentuk kerajaan.'
           : 'Tiada lobi penggal ini: parti anda tidak membentuk kerajaan pada pilihan raya terakhir. Lobi dibuka selepas pilihan raya akan datang jika parti membentuk kerajaan (peluang bergantung pada populariti parti).') + '</p></section>';
  }
  /** v13.12: senarai semak syarat Menteri Besar / Ketua Menteri / Premier untuk ADUN. */
  function kadSemakMB(p) {
    var m = KB && KB.semakMB ? KB.semakMB(p) : null;
    if (!m || m.sedia) { return ''; }
    var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">👑 ' + esc(m.label) + (m.negeri ? ' ' + esc(m.negeri) : '') + '</h2><p class="note">Syarat menuntut jawatan ' + esc(m.label) + ' selepas PRU atau PRN:</p><ul class="mbsemak">' +
      m.item.map(function (x) { return '<li>' + (x.ok ? '✅ ' : '⛔ ') + esc(x.teks) + '</li>'; }).join('') +
      '<li>ℹ️ Peluang: 100% jika parti menang majoriti sendiri; jika gabungan, ikut bahagian kerusi parti dan hubungan gabungan.</li></ul>';
    return h + (m.semua ? '<p class="note">Semua syarat dipenuhi. Tuntutan dibuka selepas pilihan raya akan datang jika parti membentuk kerajaan negeri.</p>' : '') + '</section>';
  }
  function kadKabinet(p, tanpaInfo) {
    if (!KB) { return ''; }
    var k = KB.ringkasan(p), h = '', smb = tanpaInfo ? '' : kadSemakMB(p);   // v14.19: kad maklumat sahaja dipindah ke tab Profil
    if (k.lobi && !k.hasGovernmentRole) {
      var mb = k.mb && k.mb.boleh ? k.mb : null;
      var bMB = mb ? '<div class="banner banner--gold"><strong>🏛️ Kerajaan negeri dibentuk</strong>Parti anda membentuk kerajaan negeri ' + esc(mb.negeri) + '. ' + (mb.calon && !mb.calon.pasti ? 'Anda ADUN: Presiden parti akan mencalonkan seorang ADUN (peluang anda ± ' + Math.round(mb.calon.peluang * 100) + '%).' : 'Anda Pengerusi Badan Perhubungan Negeri dan ADUN.') + ' <button type="button" class="btn btn--sm btn--gold" data-pru="mb">' + (mb.sendiri && (!mb.calon || mb.calon.pasti) ? 'Angkat Sumpah ' + esc(mb.label) : 'Runding ' + esc(mb.label)) + '</button></div>' : '';
      return smb + bMB + '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏛️ Lobi Portfolio Kerajaan</h2><p class="note">Parti membentuk kerajaan. Anda boleh melobi satu portfolio (' + k.lobi.baki + ' percubaan tinggal).</p><button type="button" class="btn btn--primary btn--block" data-pru="lobi">Buka Lobi Portfolio</button>' + (SW(p.parti) ? '<p class="note" style="font-size:.78rem;margin-top:8px">Di Sarawak, anggota kabinet negeri dipanggil Menteri, bukan EXCO. Dalam permainan, elaun dan peraturan sama dengan EXCO Negeri.</p>' : '') + '</section>';
    }
    if (!k.hasGovernmentRole && k.mbTertunda && k.mb && k.mb.boleh) {   // v13.40: lobi Menteri Persekutuan gagal, MB masih boleh dituntut sekali
      return smb + '<div class="banner banner--gold"><strong>👔 ' + esc(k.mb.label) + ' ' + esc(k.mb.negeri) + '</strong>Lobi Menteri Persekutuan tidak berjaya, tetapi anda masih boleh menuntut jawatan ' + esc(k.mb.label) + ' sekali. <button type="button" class="btn btn--sm btn--gold" data-pru="mb">Tuntut ' + esc(k.mb.label) + '</button></div>' + kadTiadaLobi(p);
    }
    if (!k.hasGovernmentRole) { return smb + (tanpaInfo ? '' : kadTiadaLobi(p)); }
    h = smb + '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏛️ ' + esc(k.portfolioName) + '</h2><p class="note">' + esc(k.tahapNama) + ' · ' + k.bulanBerjawatan + ' bulan berkhidmat · elaun +RM ' + fmt(k.elaun.myr) + ' &amp; +' + k.elaun.ip + ' IP sebulan.</p>';
    var tabK = [], MOFUI = W.MyPolitikMOFUI, adaMOF = !!(MOFUI && W.MyPolitikMOF && W.MyPolitikMOF.aktif(p));   // v13.69 Portfolio Saya; v13.70 Pejabat MOF
    if (k.pejabat) { tabK.push(['pejabat', '🏛️ Portfolio Saya']); }
    if (adaMOF) { tabK.push(['mof', '💰 Pejabat MOF']); }
    var KDNUI = W.MyPolitikKDNUI; if (KDNUI && W.MyPolitikKDN && W.MyPolitikKDN.aktif(p)) { tabK.push(['kdn', '🛡️ Pejabat KDN']); }   // v13.72
    var MDUI = W.MyPolitikMINDEFUI; if (MDUI && W.MyPolitikMINDEF && W.MyPolitikMINDEF.aktif(p)) { tabK.push(['mindef', '🎖️ Pejabat MINDEF']); }   // v13.73
    var KWUI = W.MyPolitikKKDWUI; if (KWUI && W.MyPolitikKKDW && W.MyPolitikKKDW.aktif(p)) { tabK.push(['kkdw', '🏡 Pejabat KKDW']); }   // v13.74
    var PMUI = W.MyPolitikPMUI; if (PMUI && W.MyPolitikPM && W.MyPolitikPM.isPrimeMinister(p)) { tabK.push(['pm', '👑 Pejabat PM']); }   // v13.75
    var TPMUI = W.MyPolitikTPMUI; if (TPMUI && W.MyPolitikTPM && W.MyPolitikTPM.adalahTPM(p)) { tabK.unshift(['tpm', '🤝 Pejabat TPM']); }   // v14.37
    var KLUI = W.MyPolitikKLNUI; if (KLUI && W.MyPolitikKLN && W.MyPolitikKLN.aktif(p)) { tabK.push(['kln', '🌐 Wisma Putra']); }   // v13.76
    var KEMUI = W.MyPolitikKementerianUI, KEMS = W.MyPolitikKementerian ? W.MyPolitikKementerian.senarai() : [];   // v13.77: kementerian generik
    KEMS.forEach(function (mk) { if (KEMUI && mk.aktif(p)) { tabK.push([mk.def.kunci, mk.def.tab]); } });
    if (tabK.length) {
      if (tabEXCO !== 'ringkasan' && !tabK.some(function (x) { return x[0] === tabEXCO; })) { tabEXCO = 'ringkasan'; }
      h += '<div class="exco-tab" role="tablist">' + [['ringkasan', 'Ringkasan']].concat(tabK).map(function (x) { return '<button type="button" role="tab" data-pru="exco-tab" data-id="' + x[0] + '"' + (tabEXCO === x[0] ? ' class="on" aria-selected="true"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div>';
      if (tabEXCO === 'pejabat') { return h + kadPejabat(k.pejabat) + '</section>'; }
      if (tabEXCO === 'mof') { return h + MOFUI.kad(p) + '</section>'; }
      if (tabEXCO === 'kdn') { return h + KDNUI.kad(p) + '</section>'; }
      if (tabEXCO === 'mindef') { return h + MDUI.kad(p) + '</section>'; }
      if (tabEXCO === 'kkdw') { return h + KWUI.kad(p) + '</section>'; }
      if (tabEXCO === 'pm') { return h + PMUI.kad(p) + '</section>'; }
      if (tabEXCO === 'tpm') { return h + TPMUI.kad(p) + '</section>'; }
      if (tabEXCO === 'kln') { return h + KLUI.kad(p) + '</section>'; }
      if (KEMS.some(function (mk) { return mk.def.kunci === tabEXCO; })) { return h + KEMUI.kad(tabEXCO, p) + '</section>'; }
    }
    var arah = k.arah > 0 ? ' ▲ +' + k.arah : k.arah < 0 ? ' ▼ ' + k.arah : ' ▬';
    h += bar('KPI Portfolio · ' + k.kpiLabel + arah, k.governanceRating, k.governanceRating < 30) + bar('Tekanan politik', k.tekananPolitik, k.tekananPolitik >= 70) +
      bar('Populariti nasional', k.popularitiNasional, k.popularitiNasional < 30) + (k.ketua ? bar('Tekanan Kepimpinan', k.risikoRombak, k.risikoRombak >= 60) : bar('Risiko rombakan kabinet', k.risikoRombak, k.risikoRombak >= 60));   // v14.59
    h += '<p class="note" style="margin:6px 0 4px"><b>🏗️ Peruntukan Projek (CDF)</b> · baki RM ' + fmt(k.cdfBaki) + ' · digunakan ' + k.cdfBulan + '/' + k.cdfHad + ' bulan ini. Salur ke kawasan sendiri untuk IP; jumlah besar menjejaskan KPI.</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">' +
      k.cdfPilihan.map(function (x) { return '<button type="button" class="btn btn--sm" data-pru="cdf" data-jumlah="' + x.jumlah + '"' + (x.boleh ? '' : ' disabled title="' + esc(x.sebab) + '"') + '>RM ' + fmt(x.jumlah) + ' → +' + x.ip + ' IP</button>'; }).join('') + '</div>';
    if (k.ratingRendah > 0) { h += k.ketua ? '<div class="banner banner--warn" role="alert"><strong>Tekanan Kepimpinan</strong>Penarafan di bawah 30% menjejaskan kestabilan kerajaan setiap bulan.</div>' : '<div class="banner banner--warn" role="alert"><strong>Amaran rombakan</strong>Penarafan di bawah 30% sudah ' + k.ratingRendah + ' bulan. Satu bulan lagi anda digugurkan.</div>'; }   // v14.59
    if (k.acara) { h += '<button type="button" class="btn btn--primary btn--block" data-pru="acara">⚠️ <span>' + (k.roleLevel === 'EXCO_NEGERI' || k.roleLevel === 'MENTERI_BESAR' ? 'Isu kerajaan negeri menunggu:' : 'Isu kementerian menunggu:') + '</span> <span>' + esc(k.acara.tajuk) + '</span></button>'; }
    return h + '</section>' + (SW(p.parti) ? '<p class="note" style="font-size:.78rem">Di Sarawak, anggota kabinet negeri dipanggil Menteri, bukan EXCO. Dalam permainan, elaun dan peraturan sama dengan EXCO Negeri.</p>' : '');
  }
  /* v13.69: Pejabat EXCO / Portfolio Saya: satu tindakan khas sebulan. */
  var tabEXCO = 'ringkasan';
  function teksKesan(t) {
    var x = t.kesan || {}, l = [];
    if (x.rating) { l.push('KPI ' + tanda(x.rating)); } if (x.ip) { l.push('IP ' + tanda(x.ip)); } if (x.akar) { l.push('Akar umbi ' + tanda(x.akar)); }
    if (x.dana) { l.push('Dana +RM ' + fmt(x.dana)); } if (x.pop) { l.push('Populariti ' + tanda(x.pop)); } if (x.tekanan) { l.push('Tekanan politik ' + tanda(x.tekanan)); } if (x.rombak) { l.push('Risiko rombakan ' + tanda(x.rombak)); }
    if (t.rawak) { l.push(Math.round(t.rawak.p * 100) + '% berjaya; gagal: KPI ' + t.rawak.gagal.rating + ' &amp; risiko integriti'); }
    return l.map(function (z) { return '<small>' + z + '</small>'; }).join('');
  }
  function kadPejabat(pj) {
    return '<p class="note">' + esc(pj.ikon) + ' <b>' + esc(pj.nama) + '</b> · satu tindakan khas sebulan (' + pj.ap + ' AP + dana).' + (W.MyPolitikPrestasi ? (function (f) { return f ? ' <span>Setiap tindakan juga menaikkan petunjuk negeri:</span> <b>' + esc(W.MyPolitikPrestasi.teksKesan(f).join(' · ')) + '</b>.' : ''; })(W.MyPolitikPrestasi.KESAN_TINDAKAN[W.MyPolitikPrestasi.setPortfolio(S.loadPlayer())]) : '') + (pj.sudah ? ' <b>Tindakan bulan ini sudah dibuat.</b>' : '') + '</p>' +
      pj.tindakan.map(function (t) {
        return '<div class="exco-tx"><b>' + t.ikon + ' ' + esc(t.nama) + '</b><p>' + esc(t.huraian) + '</p><small>' + pj.ap + ' AP' + (t.myr ? ' · RM ' + fmt(t.myr) : '') + '</small>' + teksKesan(t) +
          '<div><button type="button" class="btn btn--sm btn--primary" data-pru="exco-tindak" data-id="' + esc(t.id) + '"' + (t.boleh ? '' : ' disabled title="' + esc(t.sebab) + '"') + '>Laksana</button></div></div>';
      }).join('');
  }
  function tindakEXCO(id) { var r = KB.tindakanEXCO(id); toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'ralat' : 'ok') : 'ralat'); segarkan(); }
  /** Musim pilihan raya aktif (PRU/PRN atau PRK): tab khas Pilihan Raya dipaparkan. */
  function musim(p) { return !!((PRU.getPRU(p).aktif) || (PK && PK.getPRK(p).aktif)); }
  function bannerMusim(p) {
    var prk = PK && PK.getPRK(p).aktif, a = prk || PRU.getPRU(p).aktif;
    if (!a) { return ''; }
    return '<div class="banner banner--gold"><strong>📣 Musim pilihan raya sedang berlangsung' + (prk ? ' (PRK)' : '') + '</strong>Urus pencalonan, kempen dan keputusan di tab <b>Pilihan Raya</b>. <button type="button" class="btn btn--sm btn--gold" data-tab="pilihanraya">Buka tab Pilihan Raya</button></div>';
  }
  /**
   * jenis: 'pilihanraya' = kad kempen/pencalonan (tab khas); 'pemilihan' = pengira masa PRU atau banner musim;
   * 'tindakan' (lalai) = janji manifesto, kabinet dan banner musim.
   */
  function kad(p, jenis) {
    try {
      if (jenis === 'pilihanraya') { return musim(p) ? kadPRK(p) + (W.MyPolitikTularUI ? W.MyPolitikTularUI.kad(p, 'pilihanraya') : '') + (PRU.getPRU(p).aktif ? kadPRU(p) : '') : '<div class="banner"><strong>Bukan musim pilihan raya</strong>Tab ini hanya aktif semasa PRU/PRN atau PRK.</div>'; }
      if (jenis === 'pemilihan') { return (musim(p) ? bannerMusim(p) : kadPRU(p)) + (W.MyPolitikPRKLuarUI ? W.MyPolitikPRKLuarUI.kad(p) : ''); }   // v13.47: PRK luar kawasan
      return bannerNasional(p) + bannerMusim(p) + (W.MyPolitikIsuUI ? W.MyPolitikIsuUI.kad(p) : '') + (W.MyPolitikTularUI ? W.MyPolitikTularUI.kad(p) : '') + (W.MyPolitikNPCUI ? W.MyPolitikNPCUI.kad(p) : '') + (W.MyPolitikFBNUI ? W.MyPolitikFBNUI.kad(p) : '') + kadJanji(p) + kadKabinet(p) + (W.MyPolitikJemaahUI ? W.MyPolitikJemaahUI.kad(p) : '');      // v12.1: Jemaah Menteri
    } catch (e) { return ''; }
  }
  /** v14.19: kandungan tab Tindakan mengikut sub-tab (banner, media, parti, kawasan, kerajaan). */
  function bahagianTindakan(p) {
    var o = { banner: '', segera: '', media: '', parti: '', kawasan: '', kerajaan: '' };
    try {
      o.banner = bannerNasional(p) + bannerMusim(p);
      if (W.NusaKewanganPartiUI) { o.parti += W.NusaKewanganPartiUI.kad(p); }   // v16.37
      if (W.NusaTukarKerajaanUI) { o.kerajaan += W.NusaTukarKerajaanUI.kad(p); }   // v16.38
      o.segera = (W.NusaTukarKerajaanUI ? W.NusaTukarKerajaanUI.segera(p) : '') + (W.NusaKewanganPartiUI ? W.NusaKewanganPartiUI.segera(p) : '') + (W.NusaGPSParlimenUI ? W.NusaGPSParlimenUI.segera(p) : '') + (W.NusaKrisisNegaraUI ? W.NusaKrisisNegaraUI.kad(p) : '') + (W.MyPolitikIsuUI ? W.MyPolitikIsuUI.kad(p) : '') + (W.MyPolitikNPCUI ? W.MyPolitikNPCUI.kad(p) : '') + (W.MyPolitikFBNUI ? W.MyPolitikFBNUI.kad(p) : '');   // keputusan menunggu
      o.media = W.MyPolitikTularUI && !(W.MyPolitikMedia && W.MyPolitikMedia.ringkasan(p).aktif) ? W.MyPolitikTularUI.kad(p) : '';   // v14.51: digabung dalam kad Media & Imej
      if (W.NusaGPSParlimenUI) { o.kerajaan += W.NusaGPSParlimenUI.kad(p); } if (W.NusaPemerintahUI) { o.kerajaan += W.NusaPemerintahUI.kad(p); } if (W.NusaUsulRaporUI) { o.kerajaan += W.NusaUsulRaporUI.kadRapor(p); } if (W.NusaPegawaiUI) { o.kerajaan += W.NusaPegawaiUI.kad(p); } o.kawasan = (W.MyPolitikKhidmatUI ? W.MyPolitikKhidmatUI.kad(p) : '') + kadJanji(p); if (W.NusaMejaUI) { o.kerajaan += W.NusaMejaUI.kadJanji(p); }   // v16.26
      var kk = kadKabinet(p, true), peranan = KB && KB.ringkasan(p).hasGovernmentRole;
      if (peranan) { o.kerajaan += kk; } else { o.segera += kk; }
      if (W.MyPolitikSenatUI) { o.segera += W.MyPolitikSenatUI.kadTawaran(p); o.kerajaan += W.MyPolitikSenatUI.kadKuota(p); }   // v14.22: tawaran Senator-Menteri, kuota Senator (PM)   // lobi / tuntutan MB (boleh bertindak) di atas
      var JM = W.MyPolitikJemaah, jk = W.MyPolitikJemaahUI ? W.MyPolitikJemaahUI.kad(p) : '';
      if (JM && JM.perluBentuk && JM.perluBentuk(p)) { o.segera += jk; } else { o.kerajaan += jk; }
      var EXm = W.MyPolitikExco, exk = W.MyPolitikExcoUI ? W.MyPolitikExcoUI.kad(p) : '';   // v14.34: Barisan EXCO Negeri
      if (EXm && EXm.perluBentuk && EXm.perluBentuk(p)) { o.segera += exk; } else { o.kerajaan += exk; }   // bentuk / rombak Jemaah Menteri = keputusan menunggu
      var PNm = W.MyPolitikPrestasi, pnk = W.MyPolitikPrestasiUI ? W.MyPolitikPrestasiUI.kad(p) : '';   // v16.08: Prestasi Negeri (keputusan projek menunggu = atas)
      if (PNm && PNm.perluKeputusan(p)) { o.segera += pnk; } else { o.kerajaan += pnk; }
    } catch (e) { /* abaikan */ }
    return o;
  }
  /** v14.19: kad maklumat (syarat Menteri Besar, tiada lobi) untuk tab Profil. */
  function kadProfil(p) {
    function lip(html, buka) { if (!html) { return ''; } var m = /<h2 class="card__title"[^>]*>([\s\S]*?)<\/h2>/.exec(html); return '<details class="card pf-info"' + (buka ? ' open' : '') + '><summary>' + (m ? m[1] : '') + '</summary>' + html.replace(m ? m[0] : '', '').replace(/^\s*<section[^>]*>/, '').replace(/<\/section>\s*$/, '') + '</details>'; }
    try { return (W.MyPolitikBebasUI ? W.MyPolitikBebasUI.kad(p) : '') + lip(kadSemakMB(p), true) + (KB && !KB.ringkasan(p).hasGovernmentRole && !KB.ringkasan(p).lobi ? lip(kadTiadaLobi(p), false) : ''); } catch (e) { return ''; }
  }
  function bannerPenyata(p) {      // v14.78: penyata perbelanjaan pilihan raya (31 hari)
    var r = PRU.ringkasan(p), py = r.penyata, pt = r.petisyen, h = '';
    if (py && !py.siap) { h += '<div class="banner banner--gold"><strong>🧾 Penyata perbelanjaan pilihan raya</strong><span>Serahkan kepada Pengarah Pilihan Raya Negeri dalam 31 hari (Akta Kesalahan Pilihan Raya 1954).</span> <span>Perbelanjaan: RM ' + fmt(py.belanja) + ' / had RM ' + fmt(py.had) + '.</span> <button type="button" class="btn btn--sm btn--gold" data-pru="penyata">Serah penyata (' + V78.PENYATA.ap + ' AP)</button></div>'; }
    if (pt) { h += '<div class="banner"><strong>⚖️ Petisyen pilihan raya</strong>Mahkamah Pilihan Raya sedang mendengar petisyen anda.</div>'; }
    return h;
  }
  function bannerNasional(p) {      // v7.22: keputusan nasional menunggu Presiden (cth. pemain memuat semula halaman)
    return bannerPenyata(p) + (W.NusaMejaUI ? W.NusaMejaUI.banner(p) : '') + (PRU.nasionalTertunggak(p) ? '<div class="banner banner--gold"><strong>🗳️ Keputusan nasional menunggu</strong>Anda Presiden parti: tentukan pembentukan kerajaan. <button type="button" class="btn btn--sm btn--gold" data-pru="nasional">Lihat Keputusan Nasional</button></div>' : '');
  }
  function lencana(p) {
    var h = '', pru = PRU.getPRU(p), kb = KB ? KB.getKabinet(p) : null;
    PRU.semuaStatus(p).forEach(function (s) { h += '<span class="badge-office badge-office--menteri" title="Kerusi ' + esc(s.kerusi) + '">' + (s.jenis === 'ADUN' ? 'ADUN' : 'Ahli Parlimen') + (s.bebas ? (s.sikap === 'kerajaan' ? ' (Bebas, mesra kerajaan)' : s.sikap === 'pembangkang' ? ' (Bebas, pembangkang)' : ' (Bebas)') : '') + '</span> '; });   // v15.17
    if (PRU.pengkhianat && PRU.pengkhianat(p)) { h += '<span class="badge-office badge-office--gantung" title="Bertanding sebagai calon Bebas menentang calon parti">Pengkhianat Parti</span> '; }   // v13.87    // v7.55: dua jawatan wakil rakyat dipapar serentak
    if (kb && kb.hasGovernmentRole) { h += '<span class="badge-office badge-office--menteri">' + esc(kb.portfolioName) + '</span>'; }
    if (W.MyPolitikSenat ? W.MyPolitikSenat.aktif(p) : (W.MyPolitikSabahBN && W.MyPolitikSabahBN.adalah(p) && W.MyPolitikSabahBN.senatorAktif(p))) { h += ' <span class="badge-office badge-office--menteri">Senator</span>'; }   // v14.21: semua parti   // v13.16: MIC Sabah
    if (W.MyPolitikDewanRakyat && W.MyPolitikDewanRakyat.speaker(p)) { h += ' <span class="badge-office badge-office--menteri">' + esc(W.MyPolitikDewanRakyat.namaJawatan(p)) + '</span>'; }   // v14.35
    return h;
  }

  /* ---------------------------------------------------------------- ALIRAN */
  /** v14.57: lencana kekuatan kerusi (Selamat / Marginal / Sukar). */
  function lencanaKekuatan(k) {
    if (!k) { return ''; }
    var w = k.label === 'Selamat' ? 'badge--gold' : k.label === 'Sukar' ? 'badge--red' : '';
    return ' <span class="badge ' + w + '" title="Kekuatan kerusi ikut parti dan kawasan">Kerusi ' + esc(k.label) + ' (' + (k.nilai > 0 ? '+' : '') + k.nilai + ')</span>';
  }
  function opsi(id, tajuk, kecil, boleh) {
    return '<li><button type="button" class="acara__opsi' + (boleh ? '' : ' is-off') + '" data-pilih="' + esc(id) + '"' + (boleh ? '' : ' disabled') + '><b>' + tajuk + '</b><small>' + kecil + '</small></button></li>';
  }
  async function modPencalonan(p) {
    var r = PRU.ringkasan(p), a = r.aktif, kl = r.kelayakan, kl2 = PRU.kelayakan(p, true);
    var bolehLain = ['DUN', 'PARLIMEN'].some(function (z) { return kl2[z].boleh && !a.ditolak[z]; });          // v8.17
    var sebabLawan = p.pru && p.pru.prnSatu ? 'DUN ' + esc(p.pru.prnSatu.negeri) + ' dibubarkan: PRN negeri ini sahaja' : a.sebab === 'pm' ? 'Parlimen dibubarkan atas nasihat anda' : a.sebab === 'krisis' ? 'Krisis Pembubaran Dewan' : 'Tamat penggal 5 tahun';
    var kb = PRU.kelayakanBebas ? PRU.kelayakanBebas(p) : null, pecat = PRU.dipecat && PRU.dipecat(p);   // v13.87: calon Bebas
    function barisBebas(jenis, nama) {
      var x = kb && kb[jenis]; if (!x || (!pecat && !a.ditolak[jenis] && kl[jenis].boleh) || (jenis === 'DUN' && !p.dun)) { return ''; }
      return opsi('BEBAS_' + jenis, '🧍 Calon Bebas: ' + nama, 'Deposit RM ' + fmt(x.deposit) + ' (hangus jika undi kurang daripada 1/8) · tanpa jentera parti · pertandingan 3 penjuru' +
        (x.keluarParti ? '<br><b>Keahlian parti terlucut automatik.</b>' : '') + (x.boleh ? '' : '<br>' + esc(x.sebab.join('; '))), x.boleh);
    }
    function barisRunding() {                                            // v15.22: mini game rundingan kerusi (kerusi di luar kuota)
      var RDu = W.NusaRundingUI; if (!RDu) { return ''; }
      return ['PARLIMEN', 'DUN'].map(function (z) { if (a.ditolak[z] || (z === 'DUN' && !p.dun)) { return ''; } var x = RDu.pilihan(p, 'pru', z, kl[z].sebab); return x ? opsi('RUNDING_' + z, x.tajuk + ' (' + (z === 'DUN' ? 'DUN' : 'Parlimen') + ')', x.kecil, x.boleh) : ''; }).join('');
    }
    function baris(jenis, nama) {
      var k = kl[jenis], ditolak = a.ditolak[jenis];
      return opsi(jenis, (jenis === 'DUN' ? '🏛️ ' : '🏢 ') + 'Kerusi ' + nama + ' <span class="badge">' + r.ikonProfil + ' ' + esc(r.profilNama) + '</span>' + (PRU.kekuatanKerusi ? lencanaKekuatan(PRU.kekuatanKerusi(p, jenis)) : ''),
        (jenis === 'DUN' ? esc(p.dun || 'DUN') : esc(p.bahagian || 'Parlimen')) + ' · syor IP ≥ ' + k.ipMin + ' · peruntukan minimum RM ' + fmt(k.minPeruntukan) + '<br>' + (ditolak ? 'Tidak dipilih jawatankuasa.' : k.boleh ? 'Serahkan nama · peluang dipilih ± ' + k.peluang + '%' + (k.kurangTahap ? ' (−' + k.kurangTahap + ': ' + esc(k.tahap) + ')' : '') : k.sebab.map(function (z) { return '<span>' + esc(z) + '</span>'; }).join('; ')), k.boleh && !ditolak);   // v14.74: senarai pencalonan
    }
    return modal({
      tajuk: 'Pengisytiharan Pilihan Raya',
      isi: '<p class="acara__ikon" aria-hidden="true">🗳️</p><p><b>' + sebabLawan + '.</b> Hari mengundi dalam 14 hari. Populariti parti: <b>' + a.partiPopulariti + '%</b>. <span>📋 Serahkan nama ke senarai pencalonan:</span></p>' +
        '<ul class="acara__pil">' + baris('DUN', 'DUN') + baris('PARLIMEN', 'Parlimen') + barisRunding() + (kl.DUN.boleh && kl.PARLIMEN.boleh && !a.ditolak.DUN && !a.ditolak.PARLIMEN ? opsi('KEDUA', '🏛️🏢 Kedua-dua: Parlimen + DUN (serentak)', 'Satu kempen 14 hari, dua keputusan. Tumpuan terbahagi: sokongan -3%, jentera -8. Peluang diluluskan: Parlimen ' + kl.PARLIMEN.peluang + '%, DUN ' + kl.DUN.peluang + '%. Menang kedua-dua = dua jawatan wakil rakyat.', true) : p.dun && !r.jenisPBB && !a.ditolak.DUN && !a.ditolak.PARLIMEN ? opsi('KEDUA', '🏛️🏢 Kedua-dua: Parlimen + DUN (serentak)', '🔒 Dibuka apabila anda layak untuk kedua-dua kerusi di atas.', false) : '') + barisBebas('DUN', 'DUN') + barisBebas('PARLIMEN', 'Parlimen') + opsi('NONE', 'Tidak bertanding', 'Fokus jawatan parti. Tiada risiko kehilangan IP.', true) + '</ul>' +
        (bolehLain ? opsi('LAIN', '🗺️ Kerusi lain…', 'Bertanding di Parlimen atau DUN lain (calon dari luar). Peluang diluluskan lebih rendah, sokongan awal dan kos kempen terjejas; kerusi sukar memberi ganjaran IP lebih tinggi.', true) : '') +
        ((a.ditolak.DUN || a.ditolak.PARLIMEN) ? '<ul class="acara__pil">' + opsi('BANTU', '🤝 Bantu kempen calon parti', 'Tidak bertanding; Reputasi +1 dan sokongan akar umbi +3.', true) + '</ul>' : '') +   // v14.74
        '<p style="font-size:.8rem">Bahagian menghantar senarai nama; calon dipilih oleh ' + esc(PRU.jawatankuasaCalon ? PRU.jawatankuasaCalon(p) : 'Majlis Tertinggi') + ' (IP, reputasi, kedudukan parti). Parlimen: Ketua Bahagian diutamakan, tetapi bukan syarat mutlak.</p>',
      butang: []
    });
  }
  /** v14.74: senarai pendek Jawatankuasa Pemilihan Calon: anda + 2 pesaing, lobi sekali, dengar keputusan. Pulang 'dengar' atau null. */
  async function modSenarai(jenis, lk) {
    for (var g = 0; g < 4; g++) {
      var p = S.loadPlayer(), a = PRU.getPRU(p).aktif, jl = jenis === 'KEDUA' ? ['PARLIMEN', 'DUN'] : [jenis], kl = PRU.kelayakan(p, !!lk), st = PRU.statusLobiCalon(p), C = PRU.CONFIG && PRU.CONFIG.SENARAI, tambah = a && a.lobiCalon && C ? C.lobiTambah : 0, jk = PRU.jawatankuasaCalon(p), alm = W.MyPolitikPendidikan && W.MyPolitikPendidikan.bonusLantikan ? W.MyPolitikPendidikan.bonusLantikan(p) : 0;
      var isi = '<p class="acara__ikon" aria-hidden="true">🏛️</p><p style="margin:0">Senarai pendek:</p><p style="margin:0 0 4px"><b>' + esc(jk) + '</b></p><p class="note">Pesaing ialah nama lain dari Bahagian anda; jawatankuasa boleh juga memilih calon muka baharu.</p>' + jl.map(function (z) {
        var sp = PRU.senaraiPendek(p, z), pel = kl[z].peluang;
        if (lk) { try { pel = PRU.peluangKerusi(p, z, lk.kerusi).peluang || pel; } catch (e) { /* abaikan */ } }
        pel = Math.min(95, pel + tambah + alm);   // v14.76: alumni / kaitan parti institusi
        return '<h3 class="pkr-h" style="margin:8px 0 2px">' + (z === 'DUN' ? '🏛️ DUN ' : '🏢 Parlimen ') + esc(lk ? lk.kerusi.nama || '' : (z === 'DUN' ? p.dun || '' : p.bahagian || '')) + '</h3>' +
          (sp ? sp.pesaing.map(function (x) { return '<div class="kv"><span><span data-i18n-skip>' + esc(x.nama) + '</span> · <i>' + esc(x.jawatan) + '</i></span><b>' + esc(x.kuat) + '</b></div>'; }).join('') : '') +
          '<div class="kv"><span><b>Anda</b>' + (kl[z].tahap ? ' · <i>' + esc(kl[z].tahap) + '</i>' : '') + '</span><b>' + pel + '%</b></div>';
      }).join('') + (tambah ? '<p class="note">🤝 Lobi jawatankuasa: +' + tambah + ' peluang.</p>' : '') + (alm ? '<p class="note">🎓 Alumni / rangkaian institusi: +' + alm + ' peluang.</p>' : '') + (st.boleh || tambah ? '' : '<p class="note">Lobi: ' + esc(st.sebab) + '</p>');
      var pil = await modal({ tajuk: '📋 Senarai Pencalonan', isi: isi, butang: [{ label: 'Kembali', nilai: false }, { label: '🤝 Lobi (' + (C ? C.lobiAP : 2) + ' AP, RM ' + fmt(C ? C.lobiMYR : 2000) + ')', nilai: 'lobi', nonaktif: !st.boleh }, { label: '⚖️ Dengar keputusan', nilai: 'dengar', kelas: 'btn--gold' }] });
      if (pil === 'lobi') { var lr = PRU.lobiCalon(); toast(lr.mesej || lr.ralat, lr.ok ? 'ok' : 'ralat'); segarkan(); continue; }
      return pil;
    }
    return null;
  }
  /** v8.17: pemilih kerusi lain (Parlimen / DUN, semua negeri kecuali Sarawak). Pulang { jenis, kerusi } atau null. */
  async function modKerusiLain(p) {
    var Geo = W.MyPolitikGeo, a = PRU.getPRU(p).aktif, kl2 = PRU.kelayakan(p, true);
    if (!Geo || !Geo.muat) { toast('Data kerusi tidak tersedia.', 'ralat'); return null; }
    toast('Memuatkan senarai kerusi…', 'ok');
    try { await Geo.muat(['negeri', 'parlimen', 'dun']); } catch (e) { toast('Senarai kerusi tidak dapat dimuatkan. Semak sambungan internet.', 'ralat'); return null; }
    function nm(x) { return String(x || '').toLowerCase().replace(/[^a-z]/g, ''); }
    var negeri = Geo.getFitur('negeri').filter(function (n) { return nm(n.nama) !== 'sarawak'; }).sort(function (x, y) { return x.nama < y.nama ? -1 : 1; });   // UMNO tiada cawangan di Sarawak
    var kunci = Geo.kunciDariCawangan ? Geo.kunciDariCawangan(p) : {}, ownNeg = kunci && kunci.negeri != null ? String(kunci.negeri) : '';
    if (!ownNeg) { var jumpa = negeri.filter(function (n) { return nm(n.nama) === nm(p.negeri); })[0]; ownNeg = jumpa ? jumpa.id : ''; }
    var disusun = { PARLIMEN: Geo.getFitur('parlimen'), DUN: Geo.getFitur('dun') };
    var terpilih = null, jenisSemasa = kl2.PARLIMEN.boleh && !a.ditolak.PARLIMEN ? 'PARLIMEN' : 'DUN';
    function radio(j, label) { var ok = kl2[j].boleh && !a.ditolak[j]; return '<label><input type="radio" name="kjenis" value="' + j + '"' + (j === jenisSemasa ? ' checked' : '') + (ok ? '' : ' disabled') + '><span><b>' + label + '</b>' + (ok ? '' : '<small>' + (a.ditolak[j] ? 'Permohonan sudah ditolak.' : esc(kl2[j].sebab.join('; '))) + '</small>') + '</span></label>'; }
    var isi = '<p>Pilih kerusi untuk bertanding sebagai calon dari luar. Peluang diluluskan lebih rendah, sokongan awal dan kos kempen terjejas. Tahap kerusi ialah anggaran simulasi.</p>' +
      '<div class="pru-pilih">' + radio('PARLIMEN', '🏢 Parlimen') + radio('DUN', '🏛️ DUN') + '</div>' +
      '<label class="note" for="kl-negeri">Negeri</label><select id="kl-negeri" style="width:100%;margin:4px 0 8px">' + negeri.map(function (n) { return '<option value="' + esc(n.id) + '"' + (n.id === ownNeg ? ' selected' : '') + '>' + esc(n.nama) + '</option>'; }).join('') + '</select>' +
      '<label class="note" for="kl-kerusi">Kerusi</label><select id="kl-kerusi" size="6" style="width:100%;margin:4px 0 8px"></select>' +
      '<div class="note" id="kl-ringkas" aria-live="polite"></div>';
    var pr = modal({ tajuk: '🗺️ Kerusi Lain', isi: isi, butang: [{ label: 'Kembali', nilai: false }, { label: 'Mohon Dicalonkan', nilai: true, kelas: 'btn--gold', nonaktif: true }] });
    var isiEl = W.document.getElementById('modal-isi'), kaki = W.document.getElementById('modal-kaki'), mula = kaki && kaki.querySelector('button:last-child');
    if (isiEl) {
      var sNeg = isiEl.querySelector('#kl-negeri'), sKr = isiEl.querySelector('#kl-kerusi'), rg = isiEl.querySelector('#kl-ringkas');
      var isiKerusi = function () {
        var j = (isiEl.querySelector('input[name=kjenis]:checked') || {}).value || jenisSemasa, neg = sNeg.value;
        var sendiriNama = nm(j === 'DUN' ? p.dun : p.bahagian);
        var senarai = (disusun[j] || []).filter(function (f) { return String(f.negeri) === neg && !(neg === ownNeg && nm(f.nama) === sendiriNama); }).sort(function (x, y) { return x.nama < y.nama ? -1 : 1; });
        sKr.innerHTML = senarai.map(function (f) { return '<option value="' + esc(f.id) + '">' + esc(f.nama) + '</option>'; }).join('');
        if (senarai.length) { sKr.selectedIndex = 0; }
        kemas();
      };
      var kemas = function () {
        var j = (isiEl.querySelector('input[name=kjenis]:checked') || {}).value || jenisSemasa, opt = sKr.options[sKr.selectedIndex];
        terpilih = null;
        if (!opt) { rg.textContent = 'Tiada kerusi untuk pilihan ini.'; if (mula) { mula.disabled = true; } return; }
        var kr = { nama: opt.text, kod: opt.value, negeri: (negeri.filter(function (n) { return n.id === sNeg.value; })[0] || {}).nama || '', negeriSama: sNeg.value === ownNeg, sendiri: false };
        var pk = PRU.peluangKerusi(p, j, kr);
        terpilih = { jenis: j, kerusi: kr, boleh: pk.boleh };
        var tahapNota = pk.tahap === 'selamat' ? 'Kerusi selamat: sokongan awal +4.' : pk.tahap === 'marginal' ? 'Kerusi marginal: ganjaran IP lebih tinggi jika menang (+15%).' : 'Kerusi sukar: sokongan awal -5, ganjaran IP lebih tinggi jika menang (+30%).';
        rg.innerHTML = '<div><b>' + esc(kr.nama) + '</b></div><div>' + (kr.negeriSama ? 'Negeri sama' : 'Negeri lain') + '</div><div>Peluang diluluskan ± ' + pk.peluang + '% (penalti -' + pk.penalti + ')</div><div>' + tahapNota + '</div><div>' +
          (pk.pernahMenang ? 'Anda pernah menang kerusi ini: tiada penalti sokongan awal. Minimum peruntukan RM ' + fmt(pk.minPeruntukan) + '.' : 'Calon dari luar: sokongan awal -' + pk.sokongan + ', minimum peruntukan RM ' + fmt(pk.minPeruntukan) + ' (+20%).') + '</div>';
        if (mula) { mula.disabled = !pk.boleh; }
      };
      isiEl.addEventListener('change', function (e) { if (e.target && (e.target.name === 'kjenis' || e.target.id === 'kl-negeri')) { isiKerusi(); } else if (e.target && e.target.id === 'kl-kerusi') { kemas(); } });
      isiKerusi();
    }
    var ya = await pr;
    return ya && terpilih && terpilih.boleh ? { jenis: terpilih.jenis, kerusi: terpilih.kerusi } : null;
  }
  async function modRunding(p) {
    var a = PRU.getPRU(p).aktif, rk = PRU.KOS_RUNDING;
    return modal({
      tajuk: 'Rundingan Kerusi & Gabungan',
      isi: '<p class="acara__ikon" aria-hidden="true">🤝</p><p>Kerusi <b>' + esc(a.kerusi.nama) + '</b> turut dituntut oleh rakan gabungan. Jika rundingan gagal, undi terbahagi tiga (3-penjuru) dan kemenangan lebih sukar.</p><p style="font-size:.85rem">IP: <b>' + fmt(p.ip) + '</b> · Hubungan gabungan: <b>' + PRU.getPRU(p).hubunganGabungan + '</b>/100</p><ul class="acara__pil">' +
        opsi('berdepan', 'Runding berdepan', 'Kos IP ' + rk.berdepan.ip + ' · Berjaya ± ' + Math.round(rk.berdepan.jaya * 100) + '% → 1-lawan-1; gagal → 3-penjuru', p.ip >= rk.berdepan.ip) +
        (a.candidateType === 'PARLIMEN' && !a.kerusi2 && p.dun && !a.calonImport ? opsi('ganti', 'Tawar kerusi DUN sebagai ganti', 'Kos IP ' + rk.ganti.ip + ' · Berjaya ± ' + Math.round(rk.ganti.jaya * 100) + '% · anda melepaskan kerusi Parlimen ini', p.ip >= rk.ganti.ip) : '') +
        opsi('abai', 'Bertanding juga (abaikan rakan)', 'Pasti 3-penjuru · hubungan gabungan −15 · Reputasi −3', true) + '</ul>',
      butang: []
    });
  }
  /** v8.11: peruntukan kempen tidak lagi ditanda lalai (dahulu pilihan terkecil, mudah terlepas pandang). Satu pilihan sahaja = ditanda. */
  function tandaDana(pil, i) { return pil.pilihan.length === 1 && i === 0 ? ' checked' : ''; }
  function ringkasDana(p, n) {
    return n ? 'Anda melabur RM ' + fmt(n) + ' daripada Dana RM ' + fmt(p.myr) + ' (baki di tangan RM ' + fmt(Math.max(0, p.myr - n)) + '). Wang kempen yang tidak terpakai dipulangkan selepas pilihan raya.'
      : 'Sila pilih jumlah peruntukan kempen. Peruntukan lebih besar menguatkan kempen; wang yang tidak terpakai dipulangkan.';
  }
  function pasangRingkasDana(p, isiEl, semak) {
    var el = isiEl.querySelector('#pru-ringkas-dana');
    function kemas() { var d = isiEl.querySelector('input[name=dana]:checked'); if (el) { el.innerHTML = ringkasDana(p, d ? Number(d.value) : 0); } if (semak) { semak(); } }
    isiEl.addEventListener('change', function (e) { if (e.target && e.target.name === 'dana') { kemas(); } });
    kemas();
  }
  async function modManifesto(p) {
    var a = PRU.getPRU(p).aktif, pil = PRU.peruntukanPilihan(p, a), prof = a.constituencyType;
    var isi = '<p>Pilih <b>tepat 3 janji</b> manifesto. Janji yang sesuai dengan kawasan ' + PRU.IKON_PROFIL[prof] + ' <b>' + esc(PRU.PROFIL[prof]) + '</b> memberi bonus sokongan lebih besar. Janji dinilai 12 bulan selepas anda menang.</p><div class="pru-pilih" id="pru-janji">' +
      PRU.JANJI.map(function (j) { return '<label><input type="checkbox" name="janji" value="' + j.id + '"><span><b>' + j.ikon + ' ' + esc(j.nama) + '</b><small>Bonus kawasan ini +' + (j.sesuai[prof] || 0) + ' · kos pelaksanaan RM ' + fmt(j.kosBulan) + '/bulan · risiko dimungkiri ' + Math.round(j.ingkar * 100) + '%</small></span></label>'; }).join('') + '</div>' +
      '<p><b>Peruntukan kempen</b> (diambil daripada Dana anda RM ' + fmt(p.myr) + '; baki dipulangkan):</p><div class="pru-pilih" id="pru-dana">' +
      (pil.pilihan.length ? pil.pilihan.map(function (n, i) { return '<label><input type="radio" name="dana" value="' + n + '"' + tandaDana(pil, i) + '><span><b>RM ' + fmt(n) + '</b>' + (pil.bawahMin ? '<small>Bawah minimum RM ' + fmt(pil.min) + ': sokongan awal -' + pil.penalti.sokongan + '%, jentera -' + pil.penalti.jentera + '%</small>' : '') + '</span></label>'; }).join('') : '<p class="pru-ng">Dana tidak mencukupi (minimum RM ' + fmt(pil.min) + ').</p>') + '</div><p class="note" id="pru-ringkas-dana" aria-live="polite"></p>' +
      (pil.bawahMin ? '<p class="note">Dana anda kurang daripada minimum. Anda boleh bertanding dengan semua dana yang ada (kempen lebih lemah), atau menarik diri. Bulan tidak boleh dimajukan semasa pilihan raya.</p>' : '');
    var pr = modal({ tajuk: 'Manifesto & Peruntukan Kempen', isi: isi, butang: [{ label: 'Tunda', nilai: false }, { label: 'Tarik Diri', nilai: 'tarik', kelas: 'btn--danger' }, { label: 'Mula Kempen 14 Hari', nilai: true, kelas: 'btn--gold', nonaktif: true }] });
    var kaki = W.document.getElementById('modal-kaki'), mula = kaki && kaki.querySelector('button:last-child'), isiEl = W.document.getElementById('modal-isi');
    function semak() { if (mula) { mula.disabled = !(isiEl.querySelectorAll('input[name=janji]:checked').length === 3 && pil.pilihan.length && isiEl.querySelector('input[name=dana]:checked')); } }
    pasangRingkasDana(p, isiEl, semak);
    isiEl.addEventListener('change', function (e) {
      var terpilih = isiEl.querySelectorAll('input[name=janji]:checked');
      if (e.target.name === 'janji' && terpilih.length > 3) { e.target.checked = false; toast('Hanya 3 janji boleh dipilih.', 'ralat'); }
      semak();
    });
    var ya = await pr;
    if (ya === 'tarik') { return { tarik: true }; }
    if (!ya) { return null; }
    var ids = [].map.call(isiEl.querySelectorAll('input[name=janji]:checked'), function (x) { return x.value; });
    var d = isiEl.querySelector('input[name=dana]:checked');
    return { ids: ids, dana: d ? Number(d.value) : 0 };
  }

  async function alir() {
    if (sibuk) { return; }
    sibuk = true;
    try {
      var guard = 0;
      while (guard++ < 12) {
        var p = S.loadPlayer(), a = PRU.getPRU(p).aktif;
        if (!a || a.fasa === 'kempen' || a.fasa === 'keputusan') { break; }
        if (a.fasa === 'isytihar' || a.fasa === 'calon') {
          var j = await modPencalonan(p), lk = null;
          if (!j) { break; }
          if (/^RUNDING_/.test(j)) { await W.NusaRundingUI.main('pru', j.slice(8)); segarkan(); continue; }   // v15.22
          if (j === 'LAIN') { lk = await modKerusiLain(p); if (!lk) { continue; } j = lk.jenis; }                 // v8.17: kerusi lain
          if (/^BEBAS_/.test(j)) {                                                   // v13.87: calon Bebas
            var jb = j.slice(6), xb = PRU.kelayakanBebas(p)[jb];
            if (xb.keluarParti) {
              var sah = await modal({ tajuk: '🧍 Bertanding sebagai Calon Bebas?', isi: '<p>Anda akan bertanding menentang calon parti sendiri. <b>Keahlian parti anda akan terlucut dan semua jawatan parti hilang.</b> Label "Pengkhianat Parti" selama 24 bulan.</p><p>Deposit RM ' + fmt(xb.deposit) + ' dibayar daripada Dana dan hangus jika undi kurang daripada 1/8.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Ya, Teruskan', nilai: true, kelas: 'btn--danger' }] });
              if (!sah) { continue; }
            }
            var rb = PRU.bertandingBebas(jb); toast(rb.mesej || rb.ralat, rb.ok ? 'ok' : 'ralat'); segarkan(); if (!rb.ok) { continue; }
            continue;
          }
          if (j === 'NONE') {
            var tb = PRU.tidakBertanding(); toast(tb.mesej || tb.ralat, tb.ok ? 'ok' : 'ralat'); segarkan(); if (tb.nasional) { await nasional(); } break;
          }
          if (j === 'BANTU') { var bt = PRU.tidakBertanding({ bantu: true }); toast(bt.mesej || bt.ralat, bt.ok ? 'ok' : 'ralat'); segarkan(); if (bt.nasional) { await nasional(); } break; }   // v14.74
          if ((j === 'PARLIMEN' || j === 'KEDUA') && W.MyPolitikSenatUI && !(await W.MyPolitikSenatUI.sahkanBertanding())) { continue; }   // v14.21: Senator perlu letak jawatan (Perkara 49)
          if (PRU.senaraiPendek && (await modSenarai(j, lk)) !== 'dengar') { continue; }   // v14.74: senarai pendek & Jawatankuasa Pemilihan Calon
          var r = PRU.pilihKerusi(j, lk ? { kerusi: lk.kerusi } : undefined);
          if (!r.ok) { toast(r.ralat, 'ralat'); continue; }
          segarkan();
          if (r.diluluskan) { toast(r.mesej, 'ok'); } else { await modal({ tajuk: '❌ Tidak dipilih', isi: '<p>' + esc(r.mesej) + '</p><p class="note">Anda boleh menyerahkan nama bagi kerusi lain, membantu kempen calon parti, atau bertanding Bebas.</p>' }); }
          if (r.lain && r.diluluskan) { toast('Calon dari luar: sokongan awal lebih rendah dan kos kempen lebih tinggi.', 'ok'); }
          if (!r.diluluskan) {
            var p2 = S.loadPlayer(), k2 = PRU.kelayakan(p2), a2 = PRU.getPRU(p2).aktif;
            var kb2 = PRU.kelayakanBebas ? PRU.kelayakanBebas(p2) : null;
            var masihBoleh = ['DUN', 'PARLIMEN'].some(function (z) { return (!a2.ditolak[z] && k2[z].boleh) || (kb2 && kb2[z].boleh); });   // v13.87: pilihan Bebas
            if (!masihBoleh) { var t2 = PRU.tidakBertanding(); toast('Tiada kerusi lain yang layak. ' + (t2.mesej || ''), 'ralat'); segarkan(); if (t2.nasional) { await nasional(); } break; }
          }
        } else if (a.fasa === 'runding') {
          var o = await modRunding(p);
          if (!o) { break; }
          var rn = PRU.runding(o);
          if (!rn.ok) { toast(rn.ralat, 'ralat'); continue; }
          segarkan(); await modal({ tajuk: rn.penjuru3 ? '⚠️ Pertandingan 3-Penjuru' : 'Rundingan Berjaya', isi: '<p>' + esc(rn.mesej) + '</p>' });
        } else if (a.fasa === 'manifesto') {
          var m = await modManifesto(p);
          if (!m) { break; }
          if (m.tarik) { await tarikDiriPRU(); break; }
          var mk = PRU.mulaKempen(m.ids, m.dana);
          if (!mk.ok) { toast(mk.ralat, 'ralat'); continue; }
          segarkan(); toast('Kempen 14 hari bermula!', 'ok');
        } else { break; }
      }
    } finally { sibuk = false; segarkan(); }
  }

  /** v7.18: menarik diri selepas dicalonkan (supaya pemain tidak tersekat jika dana tidak cukup). */
  async function tarikDiriPRU() {
    var ya = await modal({ tajuk: 'Tarik Diri?', isi: '<p>Anda tidak akan bertanding pada pilihan raya ini. Reputasi <b>-3</b> kerana menarik diri selepas dicalonkan. Bulan boleh dimajukan semula selepas itu.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Ya, Tarik Diri', nilai: true, kelas: 'btn--danger' }] });
    if (!ya) { return; }
    var t = PRU.tidakBertanding(); toast(t.mesej || t.ralat, t.ok ? 'ok' : 'ralat'); segarkan();
    if (t.nasional) { await nasional(); }
  }

  async function kejutan() {
    var p = S.loadPlayer(), ck = PRU.keadaanKempen(p);
    if (!ck || !ck.kejutan) { return; }
    var k = ck.kejutan;
    function kesanTeks(c) {
      var x = c.kesan || null, t = [];
      if (c.rawak) { return 'Berjaya ' + Math.round(c.rawak.p * 100) + '%: ' + ringkasX(c.rawak.jaya) + ' · Gagal: ' + ringkasX(c.rawak.gagal); }
      return ringkasX(x);
    }
    function ringkasX(x) {
      if (!x) { return ''; }
      var t = [];
      if (x.dana) { t.push('Dana ' + (x.dana > 0 ? '+' : '−') + 'RM ' + fmt(Math.abs(x.dana))); }
      if (x.vs) { t.push('Sokongan ' + tanda(x.vs) + '%'); } if (x.vsMin) { t.push('Sokongan +' + x.vsMin + '–' + x.vsMaks + '%'); }
      if (x.jentera) { t.push('Jentera ' + tanda(x.jentera) + '%'); } if (x.stress) { t.push('Stress ' + tanda(x.stress)); } if (x.ip) { t.push('IP ' + tanda(x.ip)); }
      return t.join(' · ');
    }
    var id = await modal({
      tajuk: '⚡ Kejutan Kempen · Hari ' + k.hari,
      isi: '<p class="acara__ikon" aria-hidden="true">' + k.ikon + '</p><p><b>' + esc(k.tajuk) + '</b></p><p>' + esc(k.huraian) + '</p><p style="font-size:.82rem">Dana kempen: <b>RM ' + fmt(ck.aktif.campaignFunds) + '</b> · Jentera ' + Math.round(ck.aktif.jentera) + '%</p><ul class="acara__pil">' +
        k.pilihan.map(function (c) { return opsi(c.id, esc(c.label), esc(kesanTeks(c)) + (c.etika ? ' · berisiko Tataetika' : '') + (c.boleh ? '' : '<br>' + esc(c.sebab)), c.boleh); }).join('') + '</ul>',
      butang: []
    });
    if (!id) { toast('Kejutan masih menunggu keputusan anda.'); segarkan(); return; }
    var r = PRU.jawabKejutan(id);
    if (!r.ok) { toast(r.ralat, 'ralat'); segarkan(); return; }
    toast(r.mesej, r.vs < 0 ? 'ralat' : 'ok'); segarkan();
    if (r.tamat) { await selesai(); }
  }

  function htmlKeputusan(kp, a) {
    var menang = kp.menang && !kp.petisyen;
    var h = '<div class="pru-menang' + (menang ? '' : ' pru-kalah') + '">' + (menang ? '🎉 Anda Menang!' : kp.petisyen ? 'Kerusi Dibatalkan' : 'Anda Kalah') + '</div>';
    h += '<p style="text-align:center"><b>' + (menang ? (a.candidateType === 'DUN' ? 'ADUN ' : 'Ahli Parlimen ') : 'Kerusi ') + esc(a.kerusi ? a.kerusi.nama : '') + '</b>' + (kp.penjuru3 ? ' · pertandingan 3-penjuru' : '') + '</p>';
    h += pecahHtml(kp.pecah) + info78(kp);   // v14.78
    h += '<div class="kv"><span>Majoriti</span><b>' + (kp.tanpaBertanding ? 'tanpa bertanding' : kp.menang ? fmt(kp.majoriti) + ' undi' : 'kalah ' + fmt(kp.majoriti) + ' undi') + '</b></div><div class="kv"><span>Isu tempatan</span><b>' + esc(((PRU.JANJI.filter(function (j) { return j.id === kp.isuTempatan; })[0] || {}).nama) || '') + (kp.isuTepat ? ' (manifesto anda tepat)' : '') + '</b></div>';
    if (a.sabahPRN) { var sb = a.sabahPRN; h += '<div class="kv"><span>DUN Sabah (73 kerusi, anggaran)</span><b>GRS ' + sb.GRS + ' · Warisan ' + sb.Warisan + ' · BN ' + sb.BN + ' · UPKO ' + sb.UPKO + ' · Lain ' + sb.lain + '</b></div><p class="note" style="font-size:.78rem">' + (sb.kerajaanBN ? 'GRS membentuk kerajaan negeri dan BN menyertainya sebagai rakan.' : 'GRS membentuk kerajaan negeri tanpa BN (BN menang kurang daripada 3 kerusi).') + '</p>'; }   // v13.9
    if (a.sarawakPRN) { var sx = a.sarawakPRN, pSx = W.MyPolitikSave && W.MyPolitikSave.loadPlayer(), gSx = pSx && pSx.parti === 'PAS' ? 'PN' : 'PH'; h += '<div class="kv"><span>DUN Sarawak (82 kerusi, anggaran)</span><b>GPS ' + sx.GPS + ' · ' + gSx + ' ' + sx.PH + ' · PSB ' + sx.PSB + (sx.lain ? ' · Lain ' + sx.lain : '') + '</b></div><p class="note" style="font-size:.78rem">GPS membentuk kerajaan negeri Sarawak. ADUN ' + gSx + ' berada di blok pembangkang negeri' + (gSx === 'PH' ? '; Ahli Parlimen PH kekal ikut kerajaan Persekutuan' : '') + '.</p>'; }   // v14.38
    if (menang) {
      h += '<h3 style="margin:12px 0 4px">Ganjaran</h3><div class="kv"><span>Pengaruh (IP)</span><b class="pru-ok">+' + kp.bonusIp + '</b></div><div class="kv"><span>Reputasi</span><b class="pru-ok">+3</b></div>';
      h += '<p style="font-size:.85rem;margin-top:8px">' + (kp.kerajaan ? '🏛️ Parti anda membentuk kerajaan. <b>Lobi Portfolio</b> (' + (a.candidateType === 'DUN' ? (SW(S.loadPlayer().parti) ? 'Menteri Negeri Sarawak' : 'EXCO Negeri') : 'Timbalan Menteri / Menteri') + ') kini dibuka.' : 'Parti anda tidak membentuk kerajaan. Jawatan kerajaan tidak dibuka penggal ini.') + '</p>';
    } else if (!kp.petisyen) {
      h += '<h3 style="margin:12px 0 4px">Kesan</h3><div class="kv"><span>Pengaruh (IP)</span><b class="pru-ng">−100</b></div><p style="font-size:.85rem;margin-top:8px">Anda kekal dengan jawatan dalam parti. Boleh bertanding semula pada pilihan raya akan datang.</p>';
    }
    if (kp.siasatMsg) { h += '<p class="' + (kp.petisyen ? 'pru-ng' : '') + '" style="font-size:.85rem;margin-top:8px">' + esc(kp.siasatMsg) + '</p>'; }
    if (kp.anakPRU && kp.anakPRU.length) { h += kp.anakPRU.map(function (m) { return '<p style="font-size:.85rem;margin-top:6px">' + esc(m) + '</p>'; }).join(''); }   // v14.77: kerusi anak
    if (kp.kedua) {                                                          // v7.55: kerusi kedua (kempen serentak)
      var k2 = kp.kedua, m2 = k2.menang && !k2.petisyen;
      h += '<hr><div class="pru-menang' + (m2 ? '' : ' pru-kalah') + '">' + (m2 ? '🎉 Menang kerusi kedua!' : 'Kalah kerusi kedua') + '</div><p style="text-align:center"><b>' + (m2 ? (k2.jenis === 'DUN' ? 'ADUN ' : 'Ahli Parlimen ') : 'Kerusi ') + esc(k2.kerusi || '') + '</b></p>' + pecahHtml(k2.pecah) +
        '<div class="kv"><span>Majoriti</span><b>' + (k2.menang ? fmt(k2.majoriti) + ' undi' : 'kalah ' + fmt(k2.majoriti) + ' undi') + '</b></div>' + (m2 ? '<div class="kv"><span>Pengaruh (IP)</span><b class="pru-ok">+' + k2.bonusIp + '</b></div>' : '<p style="font-size:.85rem">Kekalahan kerusi kedua dikira separuh kesan.</p>');
    }
    return h;
  }
  /* v7.22: keputusan nasional & rundingan kerajaan (Presiden parti) */
  function htmlNasional(n) {
    var j = n.jumlah, pc = function (x) { return Math.max(0, x / j * 100).toFixed(1) + '%'; };
    var ket = n.status === 'MAJORITI' ? '<b>Majoriti mutlak.</b> <span>Parti anda membentuk kerajaan sendirian.</span>'
      : n.status === 'GABUNGAN' ? (n.gabungan ? '<b>Kerajaan gabungan.</b> <span>Rakan baharu: ' + esc(n.gabungan.join(', ')) + '.</span> ' : '<b>Tiada majoriti mutlak.</b> ') + '<span>Parti + rakan = ' + (n.parti + n.rakan) + ' kerusi (cukup ' + n.majoriti + ').</span> <span>Rundingan pembentukan kerajaan diperlukan.</span>'
      : '<b>Gabungan anda ' + (n.parti + n.rakan) + ' kerusi, kurang daripada ' + n.majoriti + '.</b> <span>' + (adaRundingan(n) ? 'Parlimen tergantung: anda boleh mengajak gabungan lain membentuk kerajaan.' : n.ahliGab || n.gs ? 'Gabungan anda menjadi pembangkang.' : 'Parti anda menjadi pembangkang.') + '</span>';
    return '<p style="font-size:.85rem">Anda Presiden parti. ' + j + ' kerusi Parlimen; majoriti mudah ' + n.majoriti + '.</p>' +
      '<div class="pru-nas"><div class="p" style="width:' + pc(n.parti) + '"><span>Parti</span> ' + n.parti + '</div>' + (n.rakan ? '<div class="r" style="width:' + pc(n.rakan) + '"><span>Rakan</span> ' + n.rakan + '</div>' : '') + '<div class="b" style="width:' + pc(n.pembangkang) + '"><span>Lawan</span> ' + n.pembangkang + '</div></div>' +
      '<div class="kv"><span>🔴 Parti anda</span><b>' + n.parti + ' kerusi</b></div><div class="kv"><span>🔵 Rakan gabungan</span><b>' + n.rakan + ' kerusi</b></div><div class="kv"><span>⚫ Pembangkang</span><b>' + n.pembangkang + ' kerusi</b></div>' +
      '<p style="font-size:.85rem;margin-top:8px">' + ket + '</p>' +
      (n.partiKecil ? '<p style="font-size:.8rem;color:var(--text-muted)">Parti anda parti kecil dalam gabungan: jawatan Perdana Menteri dan Timbalan dipegang parti utama. Anda boleh melobi portfolio Menteri.</p>' : n.bolehPM || n.status === 'PEMBANGKANG' ? '' : '<p style="font-size:.8rem;color:var(--text-muted)">Anda bukan Ahli Parlimen yang menang, jadi tidak layak menjadi Perdana Menteri.</p>') +
      '<p style="font-size:.72rem;color:var(--text-muted)">Anggaran permainan, bukan data pilihan raya sebenar.</p>';
  }
  /* v13.33 (Fasa 3): Rundingan Gabungan selepas Parlimen tergantung (js/rundingan.js). */
  function RGm() { return W.MyPolitikRundingan; }
  function adaRundingan(n) { var R = RGm(); return !!(n && n.status === 'PEMBANGKANG' && R && R.calon(S.loadPlayer()).length); }
  /** v16.27: istiadat angkat sumpah 3D (js/sumpah-3d.js), sekali setiap pilihan raya. */
  async function sumpah() { if (W.NusaSumpah3D) { try { await W.NusaSumpah3D.semak(); } catch (e) { /* paparan sahaja */ } } }
  /** v16.28: DUN tergantung: Pengerusi Badan Perhubungan Negeri berunding 3 hari (js/meja.js). Pulangan: true jika lobi kerajaan negeri dibuka. */
  async function negeriTergantung() { if (!W.NusaMejaUI || !W.NusaMejaUI.negeri) { return false; } var r = await W.NusaMejaUI.negeri(); segarkan(); return !!(r && r.buka); }
  async function nasional() {
    var p = S.loadPlayer(), n = PRU.nasionalTertunggak(p);
    if (!n) { return; }
    var tgS = W.MyPolitikGabunganSendiri && W.MyPolitikGabunganSendiri.penentu(p);   // v16.14: gabungan sendiri menentukan kerajaan
    if (tgS && W.NusaGabunganSendiriUI) { await W.NusaGabunganSendiriUI.penentu(); p = S.loadPlayer(); n = PRU.nasionalTertunggak(p) || n; }
    var boleRG = adaRundingan(n);
    await modal({ tajuk: '🗳️ Keputusan Nasional', isi: htmlNasional(n), butang: [{ label: n.status === 'PEMBANGKANG' ? (boleRG ? 'Runding Gabungan' : 'Teruskan') : n.status === 'MAJORITI' && n.bolehPM ? 'Teruskan' : 'Runding Pembentukan Kerajaan', nilai: true, kelas: 'btn--gold' }] });
    var pil;
    if (n.status === 'PEMBANGKANG' && boleRG) {
      var hg = W.NusaMejaUI ? await W.NusaMejaUI.buka('presiden') : null;             // v16.26: meja rundingan 5 hari (js/meja.js, js/meja-ui.js)
      if (hg && hg.ok) { await modal({ tajuk: hg.berjaya ? '🤝 Kerajaan Gabungan' : hg.guna ? '❌ Rundingan Gagal' : '🪧 Pembangkang', isi: '<p>' + (hg.ayat || [hg.mesej]).map(function (s) { return '<span>' + esc(s) + '</span>'; }).join(' ') + '</p>', butang: [{ label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }); }
      p = S.loadPlayer(); n = PRU.nasionalTertunggak(p) || n;
    }
    var mbP = PRU.mbPresiden ? PRU.mbPresiden(S.loadPlayer()) : null;   // v14.85: Presiden juga ADUN di negeri yang dimenangi
    var opsiMB = function (majoriti) { return mbP ? opsi('MB', '🏛️ ' + (majoriti ? 'Kekal di negeri: ' : 'Tuntut ') + esc(mbP.label) + ' ' + esc(mbP.negeri), majoriti ? 'Timbalan Presiden (NPC) menjadi Perdana Menteri. Anda pasti dicalonkan ' + esc(mbP.label) + (mbP.sendiri ? ' (majoriti sendiri di DUN).' : mbP.peluang == null ? '; perlu persetujuan rakan gabungan jika tiada majoriti sendiri di DUN.' : '; persetujuan rakan gabungan ± ' + mbP.peluang + '%.')
      : 'Anda ADUN ' + esc(mbP.kerusi) + ' dan Presiden: anda mencalonkan diri sendiri. ' + (mbP.sendiri ? 'Majoriti sendiri di DUN.' : mbP.peluang == null ? 'Perlu persetujuan rakan gabungan jika tiada majoriti sendiri di DUN.' : 'Peluang rakan gabungan ± ' + mbP.peluang + '%.') + ' Anda kekal Ahli Parlimen (penyokong kerajaan), tanpa jawatan kabinet.', true) : ''; };
    if (n.status === 'PEMBANGKANG') { pil = 'PEMBANGKANG'; }
    else if (n.status === 'MAJORITI' && n.bolehPM && mbP) {
      pil = await modal({ tajuk: '👑 Majoriti Mudah', isi: '<p style="font-size:.85rem">Parti anda menang ' + n.parti + ' kerusi Parlimen.</p><ul class="acara__pil">' + opsi('PM', '👑 Angkat sumpah Perdana Menteri', 'Pasti (majoriti sendiri).', true) + opsiMB(true) + '</ul>', butang: [] });
      if (!pil) { pil = 'PM'; }
    }
    else if (n.status === 'MAJORITI' && n.bolehPM) { pil = 'PM'; }
    else {
      pil = await modal({
        tajuk: n.bolehPM ? '👑 Siapa Jadi Perdana Menteri?' : '🏛️ Pembentukan Kerajaan',
        isi: '<p style="font-size:.85rem">Parti ' + n.parti + ' daripada ' + (n.parti + n.rakan) + ' kerusi gabungan. Hubungan gabungan ' + n.hubungan + '/100.</p><ul class="acara__pil">' +
          (n.bolehPM ? opsi('PM', '👑 Tuntut jawatan Perdana Menteri', n.perjanjian && n.peluangPM >= 100 ? 'Pasti: dipersetujui dalam perjanjian gabungan.' : (n.penyandang ? 'PM penyandang. ' : '') + 'Peluang berjaya ± ' + n.peluangPM + '%. Gagal: hubungan gabungan ' + PRU.CONFIG.NASIONAL.GAGAL_PM_HUBUNGAN + ' dan anda menerima Timbalan PM.', true) : '') +
          ((n.bolehPM || n.rakanPM) && !(n.perjanjian && n.perjanjian.tpm) ? opsi('TPM', '🤝 Terima Timbalan Perdana Menteri', 'Selamat. Rakan gabungan memegang jawatan Perdana Menteri.', true) : '') +
          opsiMB(false) + opsi('KABINET', '🗂️ Pilih portfolio kabinet', 'Lobi Menteri seperti biasa (guna IP dan Dana).', true) +
          (n.ahliGab ? '' : opsi('PEMBANGKANG', '🪧 Jadi pembangkang', 'Tolak gabungan. Kerajaan dibentuk tanpa anda.', true)) + '</ul>',
        butang: []
      });
      if (!pil) { pil = n.ahliGab ? 'KABINET' : 'PEMBANGKANG'; }
    }
    var r = PRU.rundingKerajaan(pil);
    if (!r.ok) { toast(r.ralat, 'ralat'); segarkan(); return; }
    segarkan();
    await modal({ tajuk: r.hasil === 'PM' ? '👑 Perdana Menteri Malaysia' : r.hasil === 'TPM' ? '🤝 Timbalan Perdana Menteri' : r.hasil === 'KABINET' ? '🗂️ Kabinet' : r.hasil === 'MB' ? '🏛️ ' + (mbP ? mbP.label : 'Menteri Besar') : '🪧 Pembangkang', isi: '<p>' + esc(r.mesej) + '</p>' + (r.hasil === 'PM' || r.hasil === 'TPM' ? '<p style="font-size:.85rem">Elaun bulanan, isu kementerian dan risiko rombakan berjalan seperti jawatan kabinet lain.</p>' : '') });
    if (await negeriTergantung()) { r.bukaLobi = true; }                          // v16.28
    if (r.bukaLobi) { var mbN = KB && KB.maklumatMB ? KB.maklumatMB(S.loadPlayer()) : null; if (mbN && mbN.boleh) { await menteriBesar(); } else { await lobi(); } }   // v13.21: MB dahulu jika layak (pilihan Lobi portfolio biasa kekal)
    segarkan();
    await sumpah();                                                             // v16.27
  }
  async function keputusan() {
    var p = S.loadPlayer(), a = PRU.getPRU(p).aktif;
    if (!a || a.fasa !== 'keputusan' || !a.keputusan) { return; }
    var kpu = a.keputusan, U0 = V78.UCAPAN;
    var u3 = W.NusaUndi3D && W.NusaUndi3D.layak(p) ? [{ label: '📺 Tonton malam undi (3D)', nilai: 'undi3d' }] : [];   // v16.02
    var uc = await modal({ tajuk: 'Keputusan Pengundian', isi: htmlKeputusan(kpu, a), butang: kpu.ucapan ? [{ label: 'Teruskan', nilai: true, kelas: 'btn--gold' }].concat(u3) :
      [{ label: (kpu.menang ? '🤝 Ucapan kemenangan beradab' : '🤝 Terima keputusan') + ' (Reputasi +' + U0.terima + ')', nilai: 'terima', kelas: 'btn--gold' }].concat(!kpu.menang && !kpu.tanpaBertanding ? [{ label: '⚖️ Failkan petisyen (RM ' + fmt(U0.petisyen.myr) + ')', nilai: 'petisyen' }] : []).concat([{ label: 'Teruskan', nilai: true }]).concat(u3) });
    if (uc === 'undi3d') { await W.NusaUndi3D.semula(); return keputusan(); }
    if (uc === 'terima' || uc === 'petisyen') { var ru = PRU.ucapan(uc); toast(ru.ok ? ru.mesej : ru.ralat, ru.ok ? 'ok' : 'ralat'); }   // v14.78
    var buka = a.keputusan.kabinetBuka;
    PRU.tutupKeputusan(); segarkan();
    if (PRU.nasionalTertunggak(S.loadPlayer())) { await nasional(); }
    else { var hw = W.NusaMejaUI ? await W.NusaMejaUI.wakil() : null; if (hw && hw.buka) { buka = true; } if (await negeriTergantung()) { buka = true; } }   // v16.26: wakil runding (Timbalan / Naib Presiden)
    if (PRU.nasionalTertunggak(S.loadPlayer())) { segarkan(); }
    else if (buka && W.MyPolitikLaluanUI && await W.MyPolitikLaluanUI.kompromi()) { segarkan(); }   // v14.84: calon kompromi PM (Presiden bukan Ahli Parlimen)
    else if (buka) { var mbk = KB && KB.maklumatMB ? KB.maklumatMB(S.loadPlayer()) : null; if (mbk && mbk.boleh) { await menteriBesar(); } else { await lobi(); } }
    await sumpah();                                                             // v16.27
  }
  async function selesai() {
    var ckm = PRU.keadaanKempen(S.loadPlayer()), mg = ckm && ckm.v78 ? ckm.v78.mengundi : null;   // v14.78: arahan hari mengundi sebelum keputusan
    if (mg && !mg.tanpaBertanding && !mg.arahan) {
      var ar = await modal({ tajuk: '🗳️ Hari Mengundi', isi: kadMengundi(mg, true) + '<p class="note">Arahan jentera hari mengundi (pilih satu):</p><ul class="acara__pil">' +
        opsi('gerak', '🚐 Gerak keluar mengundi', '<span>RM ' + fmt(mg.kos.gerak) + '</span> · <span>keluar mengundi +' + V78.MENGUNDI.gerak.turnout + '%, penyokong anda turun</span>', ckm.aktif.campaignFunds >= mg.kos.gerak) +
        opsi('paca', '🧾 PACA penuh', '<span>RM ' + fmt(mg.kos.paca) + '</span> · <span>elak undi rosak dan pertikaian; perlu untuk kiraan semula</span>', ckm.aktif.campaignFunds >= mg.kos.paca) +
        opsi('biasa', '☕ Biar semula jadi', '<span>Tiada kos</span>' + (mg.paca ? '' : ' · <span>jentera rendah: PACA tidak mencukupi</span>'), true) + '</ul>', butang: [] });
      if (!ar) { segarkan(); return; }
      var ra = PRU.arahanMengundi(ar); if (!ra.ok) { toast(ra.ralat, 'ralat'); segarkan(); return; }
    }
    W.document.body.classList.add('d3-sidang');                                  // v16.02: notis MENANG / KALAH disorok sehingga malam pengiraan undi selesai
    try {
      var r = PRU.selesaikan();
      if (!r.ok) { toast(r.ralat, 'ralat'); segarkan(); return; }
      segarkan(); if (W.NusaUndi3D) { await W.NusaUndi3D.tanya(); }
    } finally { W.document.body.classList.remove('d3-sidang'); }
    await keputusan();
  }

  async function tindak(id) {
    if (sibuk) { return; }
    var r = null, C3 = id === 'ceramah' ? W.NusaCeramah3D : null;                     // v16.04: Ceramah Perdana 3D (pilihan)
    if (C3 && C3.guna()) {
      sibuk = true; try { r = await C3.main(function (s) { return PRU.tindakanKempen(id, s === null ? null : { sambutan: s }); }); } finally { sibuk = false; }
      if (!r) { segarkan(); return; }                                                 // ditutup sebelum naik ke pentas: tiada kos
    } else { r = PRU.tindakanKempen(id); }
    if (!r.ok) { toast(r.ralat, 'ralat'); segarkan(); return; }
    toast(r.mesej + (r.risiko ? (r.risiko === 'sprm' ? ' ⚠️ Pihak berkuasa mula memerhati.' : ' ⚠️ Dakwaan fitnah dibuat.') : ''), r.risiko ? 'ralat' : 'ok');
    if (r.amaran) { toast('📊 ' + r.amaran, 'ralat'); }
    if (r.tular && r.tular.mesej) { toast(r.tular.mesej, 'ralat'); }                // v12.9: krisis tular semasa kempen                     // v12.7: amaran kerusi Marginal
    segarkan();
    sibuk = true;
    try { if (r.kejutan) { await kejutan(); } else if (r.tamat) { await selesai(); } } finally { sibuk = false; segarkan(); }
  }

  /* ---- Kabinet ---- */
  /** v8.16: jika Dana tidak cukup untuk portfolio termurah yang IP anda layak, nyatakan kekurangan dan cadangkan tangguh. */
  function amaranDanaLobi(p, k) {
    var layak = (k.portfolio || []).filter(function (x) { return (Number(p.ip) || 0) >= x.ip; });
    if (!layak.length || layak.some(function (x) { return (Number(p.myr) || 0) >= x.myr; })) { return ''; }
    var min = layak.reduce(function (a, x) { return x.myr < a ? x.myr : a; }, layak[0].myr), kurang = min - (Number(p.myr) || 0);
    return '<div class="banner banner--gold"><strong>Dana tidak mencukupi</strong>Portfolio termurah yang anda layak perlukan RM ' + fmt(min) + ' (kurang RM ' + fmt(kurang) + '). Pilih Tangguh dan kembali bila Dana cukup.</div>';
  }
  /** v14.37 (maklum balas baris 60): semua portfolio dipaparkan; cip tapis Boleh dilobi / Menteri / Timbalan / Semua (lalai: Boleh dilobi). */
  function tapisLobi(L) {
    if (!L || L.length <= 8) { return ''; }
    var n = function (f) { return L.filter(f).length; };
    var C = [['boleh', 'Boleh dilobi', n(function (x) { return x.boleh; })], ['MENTERI_PENUH', 'Menteri', n(function (x) { return x.tahap === 'MENTERI_PENUH'; })], ['TIMBALAN_MENTERI', 'Timbalan', n(function (x) { return x.tahap === 'TIMBALAN_MENTERI'; })], ['semua', 'Semua', L.length]];
    return '<div class="lb-tapis" role="group" aria-label="Tapis portfolio">' + C.map(function (c, i) { return '<button type="button" class="tn-seg__b' + (i === 0 ? ' is-on' : '') + '" data-lt="' + c[0] + '"><span>' + c[1] + '</span> (' + c[2] + ')</button>'; }).join('') + '</div>';
  }
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-lt]') : null; if (!b) { return; }
    var f = b.getAttribute('data-lt');
    Array.prototype.forEach.call(W.document.querySelectorAll('[data-lt]'), function (x) { x.classList.toggle('is-on', x === b); });
    Array.prototype.forEach.call(W.document.querySelectorAll('[data-lt-t]'), function (li) { li.hidden = !(f === 'semua' || (f === 'boleh' ? li.getAttribute('data-lt-b') === '1' : li.getAttribute('data-lt-t') === f)); });
  });
  async function lobi() {
    if (!KB) { return; }
    var guard = 0;
    while (guard++ < 5) {
      var p = S.loadPlayer(), k = KB.ringkasan(p);
      if (!k.lobi) { break; }
      var id = await modal({
        tajuk: '🏛️ Lobi Portfolio Kerajaan',
        isi: '<p>Parti membentuk kerajaan. Guna <b>IP</b> dan <b>Dana</b> untuk melobi satu portfolio. Lobi gagal = separuh kos hilang. Percubaan tinggal: <b>' + k.lobi.baki + '</b>.</p><p style="font-size:.85rem">IP: <b>' + fmt(p.ip) + '</b> · Dana: <b>RM ' + fmt(p.myr) + '</b></p>' + amaranDanaLobi(p, k) + tapisLobi(k.portfolio) + '<ul class="acara__pil">' +
          (k.tpm && k.tpm.layak ? opsi('TPM', '🤝 Lobi Timbalan Perdana Menteri', 'Timbalan Presiden · kos ' + (k.tpm.ap ? k.tpm.ap + ' AP + ' : '') + 'RM ' + fmt(k.tpm.myr) + ' + ' + k.tpm.ip + ' IP · peluang ± ' + k.tpm.peluang + '% (' + (k.tpm.pmSendiri ? 'PM dari parti anda' : 'PM dari rakan gabungan') + ') · elaun +RM ' + fmt(W.MyPolitikKabinet.gajiJawatan(p, 'TIMBALAN_PM').kasar) + ' &amp; +25 IP/bulan' + (k.tpm.boleh ? '' : '<br>' + esc(k.tpm.sebab)), k.tpm.boleh) : '') +   // v13.40
          (k.portfolio.length ? '' : '<li class="muted" style="list-style:none">Tiada portfolio dibuka pada IP anda sekarang (minimum 250 IP).</li>') + k.portfolio.map(function (x) { return opsi(x.id, (x.ikon ? x.ikon + ' ' : '') + esc(x.nama) + (x.kurangIP ? ' 🔒' : ''), (x.kurangIP ? '<span class="exco-ip"><i style="width:' + Math.round(100 * (1 - x.kurangIP / x.ip)) + '%"></i></span>Kurang ' + x.kurangIP + ' IP · ' : '') + esc(x.tahapNama) + ' · kos IP ' + x.ip + ' + RM ' + fmt(x.myr) + ' · peluang ± ' + x.peluang + '% · elaun +RM ' + fmt(x.elaun.myr) + ' &amp; +' + x.elaun.ip + ' IP/bulan' + (x.boleh ? '' : '<br>' + esc(x.sebab)), x.boleh).replace('<li>', '<li data-lt-t="' + x.tahap + '" data-lt-b="' + (x.boleh ? 1 : 0) + '"' + (k.portfolio.length > 8 && !x.boleh ? ' hidden' : '') + '>'); }).join('') +
          opsi('TANGGUH', 'Tangguh', 'Lobi kekal terbuka sehingga pilihan raya akan datang. Buka semula dari tab Pemilihan bila sedia.', true) + '</ul>',
        butang: []
      });
      if (!id) { break; }
      if (id === 'LEPAS') { KB.lepaskanLobi(); break; }
      if (id === 'TANGGUH') { toast('Lobi ditangguh. Anda boleh membukanya semula dari tab Pemilihan.', 'ok'); break; }   // v8.16: kekal terbuka
      var r = id === 'TPM' ? KB.lobiTPM() : KB.lobiPortfolio(id);
      if (!r.ok) { toast(r.ralat, 'ralat'); continue; }
      segarkan();
      await modal({ tajuk: r.dilantik ? '🏛️ Dilantik!' : 'Lobi Gagal', isi: '<p>' + esc(r.mesej) + '</p>' });
      if (r.dilantik) { break; }
      if (r.tutup) { if (r.mbTertunda) { await menteriBesar(); } break; }   // v13.40: MB masih boleh dituntut sekali
    }
    segarkan();
    await sumpah();                                                             // v16.27
  }
  /** v7.63: Menteri Besar / Ketua Menteri (majoriti sendiri = terus; gabungan = rundingan). */
  async function menteriBesar() {
    if (!KB || !KB.maklumatMB) { return; }
    var p = S.loadPlayer(), m = KB.maklumatMB(p);
    if (!m.boleh) { toast(m.sebab || 'Tidak tersedia.', 'ralat'); return; }
    var isi = m.sendiri
      ? '<p>Parti anda menang <b>' + m.parti + '</b> daripada ' + m.jumlah + ' kerusi DUN (majoriti ' + m.ambang + '). Anda boleh mengangkat sumpah sebagai <b>' + esc(m.label) + '</b>.</p>'
      : !m.jumlah ? '<p>Rakan gabungan turut menuntut jawatan itu. Peluang menuntut ' + esc(m.label) + ': ± <b>' + m.peluang + '%</b>.</p><p style="font-size:.82rem">Gagal: hubungan gabungan -10 dan anda ditawarkan ' + (SW(p.parti) ? 'Timbalan Premier' : 'EXCO Kanan') + '.</p>'
      : '<p>Parti anda <b>' + m.parti + '</b> kerusi + rakan gabungan <b>' + m.rakan + '</b> = <b>' + m.gabungan + '</b> daripada ' + m.jumlah + ' (majoriti ' + m.ambang + '). Bahagian kerusi parti dalam gabungan: <b>' + m.kongsi + '%</b>. ' + (m.janji ? '<span>Jawatan ini sudah dipersetujui dalam perjanjian gabungan.</span></p>' : 'Peluang menuntut ' + esc(m.label) + ': ± <b>' + m.peluang + '%</b>.</p><p style="font-size:.82rem">Gagal: hubungan gabungan -10 dan anda ditawarkan EXCO Kanan.</p>');
    var LUI = W.MyPolitikLaluanUI, cm = m.calon; if (LUI && cm) { isi += LUI.htmlCalonMB(cm); }   // v14.84: calon pilihan Presiden
    var kL = KB.ringkasan(p), laluan = !!(kL.lobi && kL.lobi.sumber === 'PARLIMEN');   // v13.40: Pilih Laluan Kerajaan (MP + ADUN + Pengerusi Badan Perhubungan)
    var id = await modal({ tajuk: laluan ? '🏛️ Pilih Laluan Kerajaan' : '👔 ' + esc(m.label) + ' ' + esc(m.negeri),
      isi: (laluan ? '<p>Anda menang kerusi Parlimen dan DUN. Pilih satu laluan: <b>' + esc(m.label) + ' ' + esc(m.negeri) + '</b> atau <b>Menteri / Timbalan Menteri Persekutuan</b>. Hanya satu jawatan kerajaan pada satu masa.</p>' : '') + isi + '<ul class="acara__pil">' +
        opsi('TUNTUT', m.sendiri && (!cm || cm.pasti) ? '👔 Angkat sumpah ' + esc(m.label) : '👔 Tuntut ' + esc(m.label), 'Tanpa AP · gaji RM ' + fmt(W.MyPolitikKabinet.gajiJawatan(p, 'MENTERI_BESAR').kasar) + ' &amp; +18 IP sebulan · Stress lebih berat', true) +
        (cm && !cm.pasti ? opsi('LOBIP', '🙏 Lobi Presiden parti', cm.lobi.ap + ' AP · ' + cm.lobi.ip + ' IP · skor calon +' + cm.lobi.skor + (cm.lobi.sebab ? ' · ' + esc(cm.lobi.sebab) : ''), cm.lobi.boleh) : '') +
        (m.sendiri ? '' : opsi('KANAN', SW(p.parti) ? '🤝 Terima Timbalan Premier' : '🤝 Terima EXCO Kanan', SW(p.parti) ? 'Selamat, tanpa menuntut. Elaun Menteri Negeri.' : 'Selamat, tanpa menuntut. Elaun EXCO.', true)) +
        (laluan ? opsi('LAIN', '🏛️ Menteri / Timbalan Menteri Persekutuan', 'Lobi portfolio Parlimen ikut IP anda; kekal ADUN. Jika semua percubaan gagal, ' + esc(m.label) + ' masih boleh dituntut sekali.' + (kL.tpm && kL.tpm.layak ? ' Termasuk lobi Timbalan Perdana Menteri.' : ''), true)
          : kL.lobi ? opsi('LAIN', 'Lobi portfolio biasa', (SW(p.parti) ? 'Tidak menuntut jawatan tertinggi; pilih portfolio Menteri seperti biasa.' : 'Tidak menuntut jawatan tertinggi; pilih portfolio EXCO seperti biasa.'), true) : '') +
        (laluan ? opsi('TANGGUH', 'Tangguh', 'Lobi kekal terbuka sehingga pilihan raya akan datang. Buka semula dari tab Pemilihan bila sedia.', true) : '') + '</ul>', butang: [] });
    if (!id) { return; }
    if (id === 'LAIN') { await lobi(); return; }
    if (id === 'TANGGUH') { toast('Lobi ditangguh. Anda boleh membukanya semula dari tab Pemilihan.', 'ok'); return; }
    if (id === 'LOBIP') { var rl = W.MyPolitikLaluan.lobiPresidenMB(); toast(rl.ok ? rl.mesej : rl.ralat, rl.ok ? 'ok' : 'ralat'); segarkan(); await menteriBesar(); return; }   // v14.84
    var r = id === 'TUNTUT' ? KB.tuntutMB() : KB.terimaExcoKanan();
    if (!r.ok) { toast(r.ralat, 'ralat'); return; }
    segarkan();
    await modal({ tajuk: r.dilantik === false ? 'Tuntutan Ditolak' : '👔 Dilantik!', isi: '<p>' + esc(r.mesej) + '</p>' });
    await sumpah();                                                             // v16.27
  }
  async function acara() {
    if (!KB) { return; }
    var p = S.loadPlayer(), a = KB.acaraSemasa(p);
    if (!a) { return; }
    function teks(c) {
      function r(x) { var t = []; if (!x) { return ''; } if (x.rating) { t.push('Tadbir Urus ' + tanda(x.rating) + '%'); } if (x.tekanan) { t.push('Tekanan ' + tanda(x.tekanan)); } if (x.myr) { t.push('Dana ' + (x.myr > 0 ? '+' : '−') + 'RM ' + fmt(Math.abs(x.myr))); } if (x.ip) { t.push('IP ' + tanda(x.ip)); } if (x.stress) { t.push('Stress ' + tanda(x.stress)); } if (x.rep) { t.push('Reputasi ' + tanda(x.rep)); } if (x.pop) { t.push('Populariti ' + tanda(x.pop)); } if (x.rombak) { t.push('Risiko rombakan ' + tanda(x.rombak)); } return t.join(' · '); }
      return c.rawak ? 'Berjaya ' + Math.round(c.rawak.p * 100) + '%: ' + r(c.rawak.jaya) + ' · Gagal: ' + r(c.rawak.gagal) : r(c.kesan);
    }
    var id = await modal({
      tajuk: a.ikon + ' ' + a.tajuk,
      isi: '<p>' + esc(a.huraian) + '</p><p style="font-size:.82rem">Penarafan Tadbir Urus: <b>' + KB.getKabinet(p).governanceRating + '%</b></p>' + (a.pengganda && a.pengganda !== 1 ? '<p class="acara__skala"><span class="pn-chip">×' + a.pengganda + '</span> <span>Kos dan ganjaran Dana ikut peringkat jawatan anda.</span></p>' : '') + '<ul class="acara__pil">' + a.pilihan.map(function (c) { return opsi(c.id, esc(c.label), esc(teks(c)) + (c.boleh ? '' : '<br>' + esc(c.sebab)), c.boleh); }).join('') + '</ul>',
      butang: []
    });
    if (!id) { toast('Isu kementerian masih menunggu keputusan anda.'); return; }
    var r = KB.jawabAcara(id);
    if (!r.ok) { toast(r.ralat, 'ralat'); return; }
    toast(r.mesej + (r.rating ? ' Tadbir Urus ' + tanda(r.rating) + '%.' : ''), r.rating < 0 ? 'ralat' : 'ok'); segarkan();
  }

  /* ---- PRK (Pilihan Raya Kecil) ---- */
  function kadPRK(p) {
    if (!PK) { return ''; }
    var r = PK.ringkasan(p), a = r.aktif;
    if (!a) { return ''; }
    var kenal = (a.jenis === 'DUN' ? 'DUN ' : 'Parlimen ') + esc(a.nama);
    if (a.fasa === 'kempen') {
      var ck = PK.keadaanKempen(p), h = '<section class="card pru-kempen"><h2 class="card__title" style="margin:0 0 4px">⚡ Kempen Kilat PRK · ' + kenal + '</h2>';
      h += '<p class="note">Hari <b>' + ck.hariSemasa + '/7</b> · sentimen nasional <b>' + (ck.sentimen > 0 ? '+' : '') + ck.sentimen + '</b> · lawan: <span data-jenama-skip>' + esc(a.lawan) + '</span>' + (a.pertahan ? ' · kerusi dipertahankan' : ' · kerusi lawan') + '</p><div class="pru-hari" aria-hidden="true">';
      for (var i = 0; i < 7; i++) { h += '<i class="' + (i < ck.hariSemasa ? 'd' : i === ck.hariSemasa ? 'n' : '') + '"></i>'; }
      h += '</div>' + pecahHtml(ck.pecahan) + bar('Sokongan pengundi', a.voterSupport, a.voterSupport < 30) + bar('Dana kempen', Math.min(100, a.campaignFunds / 150), a.campaignFunds < 2500, 'RM ' + fmt(a.campaignFunds)) + bar('Tenaga jentera', a.jentera, a.jentera < 35) + bar('Stress', p.stress || 0, (p.stress || 0) >= 60);
      h += panelPRK81(p, a);   // v14.81
      if (ck.hariBaki <= 0) { var mgP = PK.infoMengundiPRK ? PK.infoMengundiPRK(a) : null; return h + kadMengundi(mgP, true) + '<button type="button" class="btn btn--primary btn--block" data-pru="prk-selesai">🗳️ ' + (mgP && mgP.tanpaBertanding ? 'Lihat Keputusan' : 'Hari Mengundi: Lihat Keputusan') + '</button></section>'; }
      h += '<div class="choice-list">' + ck.tindakan.map(function (t) {
        return '<button type="button" class="choice" data-pru="prk-tindak" data-id="' + esc(t.id) + '"' + (t.boleh ? '' : ' disabled') + '><span class="choice__title">' + t.ikon + ' ' + esc(t.nama) + (t.pengganda !== 1 ? ' <span class="badge ' + (t.pengganda > 1 ? 'badge--gold' : 'badge--red') + '">×' + t.pengganda + '</span>' : '') + '</span><span class="choice__fx">' +
          fx((t.dana ? '−RM ' + fmt(t.dana) + ' · ' : '') + (t.gain[1] ? 'Sokongan +' + t.gain[0] + '–' + t.gain[1] + '% · ' : '') + 'Stress ' + tanda(t.stress)) + '</span>' + (t.boleh ? '' : '<span class="choice__desc" style="color:var(--danger)">' + esc(t.sebab) + '</span>') + '</button>';
      }).join('') + '</div>';
      if (a.log && a.log.length) { h += '<ul class="pru-log">' + a.log.slice(0, 3).map(function (l) { return '<li><b>Hari ' + l.hari + ':</b> ' + esc(l.teks) + '</li>'; }).join('') + '</ul>'; }
      return h + '</section>';
    }
    if (a.fasa === 'keputusan') { return '<section class="card"><h2 class="card__title" style="margin:0 0 4px">⚡ Keputusan PRK ' + kenal + '</h2><button type="button" class="btn btn--primary btn--block" data-pru="prk-keputusan">Lihat Keputusan</button></section>'; }
    return '<section class="card"><h2 class="card__title" style="margin:0 0 4px">⚡ Pilihan Raya Kecil · ' + kenal + '</h2><p class="note">' + esc(r.sebab) + '. Bulan tidak boleh dimajukan sehingga PRK selesai.</p><button type="button" class="btn btn--primary btn--block" data-pru="prk-buka">Teruskan</button>' + (a.fasa === 'calon' ? '<button type="button" class="btn btn--ghost btn--block" style="margin-top:8px" data-pru="prk-tarik">Tarik diri (tidak bertanding)</button>' : '') + '</section>';
  }
  /* v14.81: ciri v14.78 dalam kempen kilat PRK */
  function panelPRK81(p, a) {
    if (!PK || !PK.status81) { return ''; }
    var st = PK.status81(p, a), h = '';
    if (!st.penamaan) {
      var P0 = V78.PENAMAAN;
      h += '<div class="v78"><h3>📝 Hari Penamaan Calon</h3><p class="note" style="margin:0 0 6px"><span>Kertas penamaan dan deposit diserahkan.</span> <span>Tempoh bantahan 1 jam: pilih satu sebelum hari pertama kempen.</span></p><div class="v78-btn">' +
        b78p('penamaan:bantah', '⚖️ Bantah kertas lawan (' + P0.bantah.ap + ' AP)', null) + b78p('penamaan:arak', '🎺 Perarakan penyokong', null) + b78p('penamaan:sederhana', '🙏 Penamaan sederhana', null) + '</div></div>';
    }
    var mg = PK.infoMengundiPRK(a);
    h += '<div class="v78"><h3>🎯 Tindakan khas kempen</h3><div class="v78-btn">' + b78p('debat', '🎙️ Debat calon' + (a.debat ? ' ✓' : ''), st.debat) + b78p('tokoh', '⭐ Jemput tokoh' + (a.tokoh ? (a.tokoh.setuju ? ' ✓' : ' ✗') : ''), st.tokoh) + '</div>' +
      bar('Perbelanjaan kempen (had Akta Kesalahan Pilihan Raya 1954)', mg.belanja / mg.had * 100, mg.belanja > mg.had, 'RM ' + fmt(mg.belanja) + ' / ' + fmt(mg.had)) + '</div>';
    return h;
  }
  function b78p(act, label, sebab) { return '<button type="button" class="btn btn--sm btn--ghost" data-pru="prk78" data-act="' + act + '"' + (sebab ? ' disabled title="' + esc(sebab) + '"' : '') + '>' + label + '</button>'; }
  async function aksiPRK81(act) {
    if (sibuk || !PK) { return; }
    var r = null, x = act.split(':'), a = PK.getPRK(S.loadPlayer()).aktif;
    if (x[0] === 'penamaan') { r = PK.penamaanPRK(x[1]); }
    else if (x[0] === 'debat') {
      var D = V78.DEBAT.pilihan, prf = a ? a.constituencyType : '';
      var id = await modal({ tajuk: '🎙️ Debat calon', isi: '<p class="note">Kejayaan bergantung pada Reputasi, bonus debat (Pendidikan / Bahasa Inggeris) dan Stres.</p><ul class="acara__pil">' +
        (W.NusaMini3D && W.NusaMini3D.guna() ? opsi('studio', '📺 Pergi ke studio TV', '<span>Mini game 3D: tiga topik. Hasil ikut persembahan anda.</span>', true) : '') +
        ['fakta', 'serang', 'rakyat'].map(function (k) { var c = D[k], mm = c.profil && c.profil[prf]; return opsi(k, esc(c.nama), '<span>' + Math.round(c.p * 100) + '% asas</span> · <span>berjaya +' + c.jaya + '%</span> · <span>gagal ' + c.gagal + '%</span>' + (mm ? ' · <span>×' + mm + ' kawasan ini</span>' : ''), true); }).join('') +
        opsi('tolak', esc(D.tolak.nama), '<span>Sokongan ' + D.tolak.vs + '% ("lari debat")</span>', true) + '</ul>', butang: [] });
      if (!id) { return; } if (id === 'studio') { var tv = await W.NusaMini3D.debatTV(prf, 'prk'); if (!tv) { return; } r = PK.debatPRK(tv.k, { nilai: tv.nilai }); if (W.MyPolitikUndo) { W.MyPolitikUndo.rawak(); } } else { r = PK.debatPRK(id); }
    } else if (x[0] === 'tokoh') {
      var T = V78.TOKOH, pr = PRU.ringkasan ? S.loadPlayer() : null, hub = Number(PRU.getPRU(S.loadPlayer()).hubunganGabungan) || 0, pres = PRU.adalahPresiden ? PRU.adalahPresiden(S.loadPlayer()) : false;
      var id2 = await modal({ tajuk: '⭐ Jemput tokoh turun padang', isi: '<p class="note">Sekali sahaja. Peluang tokoh bersetuju lebih tinggi di kerusi Marginal dan jika Kesetiaan AJK tinggi. Semua tokoh ialah watak rekaan.</p><ul class="acara__pil">' +
        opsi('presiden', esc(T.presiden.nama), '<span>Sokongan +' + T.presiden.vs + '%</span> · <span>Kesetiaan AJK ' + T.presiden.ajk + ' (terhutang budi)</span>', !pres) +
        opsi('sayap', esc(T.sayap.nama), '<span>Sokongan +' + T.sayap.vs + '%</span> · <span>jentera +' + T.sayap.jentera + '%</span>', true) +
        opsi('gabungan', esc(T.gabungan.nama), '<span>Sokongan +' + T.gabungan.vs + '%</span> · <span>perlu hubungan gabungan ' + T.gabungan.hubungan + '+ (kini ' + hub + ')</span>', hub >= T.gabungan.hubungan) + '</ul>', butang: [] });
      if (!id2) { return; } r = PK.tokohPRK(id2);
    }
    if (!r) { return; }
    toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); segarkan();
  }
  async function alirPRK() {
    if (sibuk || !PK) { return; }
    sibuk = true;
    try {
      for (var g = 0; g < 8; g++) {
        var p = S.loadPlayer(), r = PK.ringkasan(p), a = r.aktif;
        if (!a || a.fasa === 'kempen' || a.fasa === 'keputusan') { break; }
        if (a.fasa === 'isytihar') {
          var kl = r.kelayakan, RDu = W.NusaRundingUI, rdP = RDu && !kl.bebas ? RDu.pilihan(p, 'prk', a.jenis, kl.sebab) : null, kxP = rdP && W.MyPolitikRunding ? W.MyPolitikRunding.konteks(p, a.jenis) : null;   // v15.22
          var j = await modal({
            tajuk: '⚡ Pilihan Raya Kecil',
            isi: '<p class="acara__ikon" aria-hidden="true">🗳️</p><p><b>' + esc(r.sebab) + '</b> (kerusi ' + (a.jenis === 'DUN' ? 'DUN ' : 'Parlimen ') + esc(a.nama) + '). Hari mengundi dalam <b>7 hari</b>.</p><p style="font-size:.85rem">Sentimen nasional: <b>' + (r.sentimen > 0 ? '+' : '') + r.sentimen + '</b> · ' + (a.pertahan && kxP && kxP.rakan ? 'Kerusi dipertahankan oleh gabungan anda (' + esc(kxP.gab) + '); calon daripada ' + esc(W.MyPolitikRunding.namaParti(kxP.rakan)) + '.' : a.pertahan ? 'Kerusi dipertahankan oleh parti anda (kalah = penalti lebih berat).' : 'Kerusi dimenangi pihak lawan sebelum ini (menang = bonus tambahan).') + '</p><ul class="acara__pil">' +
              (kl.bebas ? opsi('calon', '🧍 Bertanding sebagai calon Bebas', 'Tanpa jentera & tokoh parti · peruntukan minimum RM ' + fmt(kl.minPeruntukan), (Number(p.myr) || 0) >= kl.minPeruntukan) :   // v15.16
              opsi('calon', 'Mohon dicalonkan', 'Syor IP ≥ ' + kl.ipMin + ' · peruntukan minimum RM ' + fmt(kl.minPeruntukan) + '<br>' + (kl.boleh ? 'Peluang diluluskan ± ' + kl.peluang + '%' : esc(kl.sebab.join('; '))), kl.boleh && (Number(p.myr) || 0) >= kl.minPeruntukan)) +
              (rdP ? opsi('runding', rdP.tajuk, rdP.kecil, rdP.boleh) : '') +
              opsi('tidak', 'Tidak bertanding', 'Tiada risiko kehilangan IP.', true) + '</ul>', butang: [] });
          if (!j) { break; }
          if (j === 'runding') { await RDu.main('prk', a.jenis); segarkan(); continue; }   // v15.22: mini game rundingan kerusi
          if (j === 'tidak') { var t = PK.tidakBertanding(); toast(t.mesej || t.ralat, t.ok ? 'ok' : 'ralat'); segarkan(); break; }
          var m = PK.mohonCalon(); toast(m.mesej || m.ralat, m.diluluskan ? 'ok' : 'ralat'); segarkan();
          if (!m.ok || !m.diluluskan) { break; }
        } else if (a.fasa === 'calon') {
          var pil = r.peruntukan;
          var pr = modal({ tajuk: 'Peruntukan Kempen Kilat', isi: '<p>Kempen kilat <b>7 hari</b>: kos tinggi dan Stress naik pantas (+2 sehari selain kos tindakan). Dana anda: <b>RM ' + fmt(p.myr) + '</b>. Baki dipulangkan.</p><div class="pru-pilih" id="pru-dana">' +
            pil.pilihan.map(function (n, i) { return '<label><input type="radio" name="dana" value="' + n + '"' + tandaDana(pil, i) + '><span><b>RM ' + fmt(n) + '</b></span></label>'; }).join('') + '</div><p class="note" id="pru-ringkas-dana" aria-live="polite"></p>',
            butang: [{ label: 'Tunda', nilai: false }, { label: 'Mula Kempen 7 Hari', nilai: true, kelas: 'btn--gold', nonaktif: true }] });
          var kakiK = W.document.getElementById('modal-kaki'), mulaK = kakiK && kakiK.querySelector('button:last-child'), isiK = W.document.getElementById('modal-isi');
          if (isiK) { pasangRingkasDana(p, isiK, function () { if (mulaK) { mulaK.disabled = !isiK.querySelector('input[name=dana]:checked'); } }); }
          var ya = await pr;
          if (!ya) { break; }
          var d = W.document.querySelector('#modal-isi input[name=dana]:checked');
          var dana = d ? Number(d.value) : pil.min;
          var kk = PK.byElectionCampaign(dana); if (!kk.ok) { toast(kk.ralat, 'ralat'); break; }
          segarkan(); toast('Kempen kilat 7 hari bermula!', 'ok');
        } else { break; }
      }
    } finally { sibuk = false; segarkan(); }
  }
  async function tindakPRK(id) {
    if (sibuk) { return; }
    var r = PK.tindakanKilat(id);
    if (!r.ok) { toast(r.ralat, 'ralat'); segarkan(); return; }
    toast(r.mesej, 'ok'); segarkan();
    if (r.tamat) { await selesaiPRK(); }
  }
  async function tarikDiriPRK() {                                  // v7.18
    var ya = await modal({ tajuk: 'Tarik Diri daripada PRK?', isi: '<p>Anda tidak akan bertanding dalam PRK ini. Bulan boleh dimajukan semula selepas itu.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Ya, Tarik Diri', nilai: true, kelas: 'btn--danger' }] });
    if (!ya) { return; }
    var t = PK.tidakBertanding(); toast(t.mesej || t.ralat, t.ok ? 'ok' : 'ralat'); segarkan();
  }
  async function selesaiPRK() {
    var aP = PK.getPRK(S.loadPlayer()).aktif, mg = aP && PK.infoMengundiPRK ? PK.infoMengundiPRK(aP) : null;   // v14.81: arahan hari mengundi
    if (mg && !mg.tanpaBertanding && !mg.arahan) {
      var ar = await modal({ tajuk: '🗳️ Hari Mengundi', isi: kadMengundi(mg, true) + '<p class="note">Arahan jentera hari mengundi (pilih satu):</p><ul class="acara__pil">' +
        opsi('gerak', '🚐 Gerak keluar mengundi', '<span>RM ' + fmt(mg.kos.gerak) + '</span> · <span>keluar mengundi +' + V78.MENGUNDI.gerak.turnout + '%, penyokong anda turun</span>', aP.campaignFunds >= mg.kos.gerak) +
        opsi('paca', '🧾 PACA penuh', '<span>RM ' + fmt(mg.kos.paca) + '</span> · <span>elak undi rosak dan pertikaian; perlu untuk kiraan semula</span>', aP.campaignFunds >= mg.kos.paca) +
        opsi('biasa', '☕ Biar semula jadi', '<span>Tiada kos</span>' + (mg.paca ? '' : ' · <span>jentera rendah: PACA tidak mencukupi</span>'), true) + '</ul>', butang: [] });
      if (!ar) { segarkan(); return; }
      var ra = PK.arahanMengundiPRK(ar); if (!ra.ok) { toast(ra.ralat, 'ralat'); segarkan(); return; }
    }
    var r = PK.selesaikan();
    if (!r.ok) { toast(r.ralat, 'ralat'); segarkan(); return; }
    segarkan(); await keputusanPRK();
  }
  async function keputusanPRK() {
    var p = S.loadPlayer(), a = PK.getPRK(p).aktif;
    if (!a || a.fasa !== 'keputusan' || !a.keputusan) { return; }
    var k = a.keputusan, h = '<div class="pru-menang' + (k.menang ? '' : ' pru-kalah') + '">' + (k.menang ? '🎉 Anda Menang PRK!' : 'Anda Tewas PRK') + '</div>';
    h += '<p style="text-align:center"><b>' + (k.menang ? (a.jenis === 'DUN' ? 'ADUN ' : 'Ahli Parlimen ') : 'Kerusi ') + esc(a.nama) + '</b></p>';
    h += pecahHtml([{ nama: a.bebas ? 'Anda (Bebas)' : 'Anda (UMNO)', nilai: k.anda, ke: 'anda' }, { nama: k.lawanNama, nilai: k.lawan, ke: 'lawan' }]);   // v15.18
    h += info78(k);   // v14.81: kiraan langsung, keluar mengundi, kiraan semula, perbelanjaan
    h += '<div class="kv"><span>Majoriti</span><b>' + (k.tanpaBertanding ? 'tanpa bertanding' : (k.menang ? '' : 'kalah ') + fmt(k.majoriti) + ' undi') + '</b></div><div class="kv"><span>Ayunan sentimen nasional</span><b>' + (k.sentimen > 0 ? '+' : '') + k.sentimen + '%</b></div>';
    h += k.menang ? '<h3 style="margin:12px 0 4px">Ganjaran</h3><div class="kv"><span>Pengaruh (IP)</span><b class="pru-ok">+' + k.bonusIp + '</b></div><div class="kv"><span>Kestabilan</span><b class="pru-ok">' + esc(k.stabil) + '</b></div>'
      : '<h3 style="margin:12px 0 4px">Penalti</h3><div class="kv"><span>Pengaruh (IP)</span><b class="pru-ng">−' + k.penaltiIp + '</b></div><div class="kv"><span>Kestabilan</span><b class="pru-ng">' + esc(k.stabil) + '</b></div>';
    await modal({ tajuk: 'Keputusan PRK', isi: h, butang: [{ label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] });
    PK.tutupKeputusan(); segarkan();
  }

  async function salurCDF(jumlah) {
    var r = KB.salurCDF(jumlah);
    toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); segarkan();
  }
  async function majuJanji(id) {
    var r = PRU.majukanJanji(id);
    toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); segarkan();
  }

  async function selepasBulan(peristiwa) {
    var senarai = peristiwa || [];
    if (senarai.some(function (e) { return e.jenis === 'prk_isytihar'; })) { await alirPRK(); return; }
    if (senarai.some(function (e) { return e.jenis === 'pru_isytihar'; })) { await alir(); return; }
    if (senarai.some(function (e) { return e.jenis === 'kabinet_acara'; })) { await acara(); }
  }

  W.document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-pru]') : null;
    if (!t || t.disabled) { return; }
    var a = t.getAttribute('data-pru');
    if (a === 'buka') { alir(); } else if (a === 'tindak') { tindak(t.getAttribute('data-id')); } else if (a === 'jentera') { hantarJentera(t.getAttribute('data-i')); } else if (a === 'kejutan') { sibuk = true; kejutan().then(function () { sibuk = false; segarkan(); }, function () { sibuk = false; }); }
    else if (a === 'penyata') { var rp = PRU.serahPenyata(); toast(rp.ok ? rp.mesej : rp.ralat, rp.ok ? 'ok' : 'ralat'); segarkan(); }
    else if (a === 'v78') { aksi78(t.getAttribute('data-act')); }   // v14.78
    else if (a === 'prk78') { aksiPRK81(t.getAttribute('data-act')); }   // v14.81
    else if (a === 'selesai') { selesai(); } else if (a === 'nasional') { nasional(); } else if (a === 'keputusan') { keputusan(); } else if (a === 'lobi') { lobi(); } else if (a === 'mb') { menteriBesar(); } else if (a === 'acara') { acara(); } else if (a === 'tarik') { tarikDiriPRU(); } else if (a === 'prk-tarik') { tarikDiriPRK(); } else if (a === 'prk-buka') { alirPRK(); } else if (a === 'prk-tindak') { tindakPRK(t.getAttribute('data-id')); } else if (a === 'prk-selesai') { selesaiPRK(); } else if (a === 'prk-keputusan') { keputusanPRK(); } else if (a === 'cdf') { salurCDF(t.getAttribute('data-jumlah')); } else if (a === 'janji') { majuJanji(t.getAttribute('data-id')); }
    else if (a === 'exco-tab') { var tid = t.getAttribute('data-id'), kems = W.MyPolitikKementerian ? W.MyPolitikKementerian.senarai().map(function (mk) { return mk.def.kunci; }) : []; tabEXCO = ['pejabat', 'mof', 'kdn', 'mindef', 'kkdw', 'pm', 'tpm', 'kln'].concat(kems).indexOf(tid) >= 0 ? tid : 'ringkasan'; segarkan(); } else if (a === 'exco-tindak') { tindakEXCO(t.getAttribute('data-id')); }   // v13.69
  });

  W.NusaPRU_UI = {  nasional: nasional, musim: musim, kad: kad, bahagianTindakan: bahagianTindakan, kadProfil: kadProfil, lencana: lencana, selepasBulan: selepasBulan, alir: alir, kejutan: kejutan, keputusan: keputusan, lobi: lobi, menteriBesar: menteriBesar, acara: acara, selesai: selesai };
})(window);
