/* ==========================================================================
   Nusa Politik — js/laluan-ui.js   (v14.84)
   Paparan js/laluan.js: jadual calon Menteri Besar (dalam tetingkap MB, js/pru-ui.js), banner & tetingkap Krisis Majoriti
   (Akuan Berkanun), tetingkap calon kompromi PM selepas PRU.
   ========================================================================== */
(function (W) {
  'use strict';
  var LL = W.MyPolitikLaluan, S = W.MyPolitikSave;
  if (!LL || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function nm(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function rm(n) { return Number(n || 0).toLocaleString('en'); }
  function opsi(id, tajuk, kecil, boleh) { return '<li><button type="button" class="acara__opsi' + (boleh === false ? ' is-off' : '') + '" data-pilih="' + esc(id) + '"' + (boleh === false ? ' disabled' : '') + '><b>' + tajuk + '</b><small>' + kecil + '</small></button></li>'; }
  function lapor(r) { if (!r) { return; } if (U().toast) { U().toast(r.ok ? r.mesej : (r.ralat || r.mesej), r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); } }

  /* ---------- 1. Calon Menteri Besar ---------- */
  function htmlCalonMB(c) {
    if (!c) { return ''; }
    var h = '<div class="ll-kad"><p class="ll-h">👑 Calon pilihan Presiden parti</p>';
    if (c.pasti) { return h + '<p class="note">' + (c.presiden ? 'Anda Presiden parti: anda mencalonkan diri sendiri.' : c.pengerusi ? 'Anda Pengerusi Badan Perhubungan Negeri: pasti dicalonkan.' : 'Anda pasti dicalonkan.') + '</p></div>'; }
    h += '<table class="ll-t"><tr><th>Calon (ADUN)</th><th>Kelebihan</th><th class="r">Skor</th></tr>' + c.calon.map(function (x) {
      return '<tr' + (x.pemain ? ' class="is-anda"' : '') + '><td>' + (x.pemain ? '<b>Anda</b>' : nm(x.nama)) + (x.penggal ? ' · ' + x.penggal + ' penggal' : '') + '</td><td>' + (x.tag || []).map(function (t) { return '<span class="ll-tag">' + esc(t) + '</span>'; }).join(' ') +
        (x.bukanADUN ? ' <span class="neg">bukan ADUN</span>' : '') + '</td><td class="r">' + (x.skor ? (x.pemain ? '<b>' + x.skor + '</b>' : x.skor) : '—') + '</td></tr>';
    }).join('') + '</table>';
    h += '<p class="note"><span>Skor anda:</span> ' + c.butir.map(function (b) { return '<span>' + esc(b.teks) + '</span> ' + (b.n > 0 ? '+' : '') + b.n; }).join(' · ') + ' · <span>Peluang dicalonkan ±</span> <b>' + Math.round(c.peluang * 100) + '%</b></p>';
    if (c.istana.risiko) { h += '<p class="note neg">⚠️ Istana mungkin tidak memperkenan (Integriti ' + c.istana.integriti + ' &lt; ' + LL.CONFIG.MB.istana.integriti + ').</p>'; }
    return h + '</div>';
  }

  /* ---------- 2. Krisis Majoriti ---------- */
  function bar(r) {
    var k = r.krisis, w = function (n) { return (n / r.kerusi * 100).toFixed(1) + '%'; }, baki = Math.max(0, r.perlu - r.jumlah);
    return '<div class="ll-bar" aria-label="Akuan Berkanun ' + r.jumlah + ' / ' + r.perlu + '"><span style="width:' + w(k.sd.parti) + ';background:#C8102E">' + k.sd.parti + '</span><span style="width:' + w(k.sd.rakan) + ';background:#F2B705;color:#111">' + k.sd.rakan + '</span>' +
      (k.sd.borneo ? '<span style="width:' + w(k.sd.borneo) + ';background:#5B5BD6">' + k.sd.borneo + '</span>' : '') + (k.sd.bebas ? '<span style="width:' + w(k.sd.bebas) + ';background:#1E7F4F">' + k.sd.bebas + '</span>' : '') + '</div>' +
      '<p class="note">🟥 Parti · 🟨 Rakan gabungan · 🟪 Borneo · 🟩 Bebas — <b>' + r.jumlah + ' / ' + r.perlu + '</b>' + (baki ? ' (perlu ' + baki + ' lagi)' : ' ✓') + ' · Saingan: ' + k.saingan + ' SD</p>';
  }
  function banner(p) {
    try {
      var r = LL.ringkasanKrisis(p); if (!r) { return ''; }
      return '<div class="banner banner--warn" role="alert"><strong>📜 Krisis majoriti: Perdana Menteri meletak jawatan</strong><span>Kumpul Akuan Berkanun: ' + r.jumlah + ' / ' + r.perlu + ' · pusingan ' + r.pusingan + ' / ' + r.maksPusingan + '. Jika tidak diselesaikan bulan ini, anda menghadap Agong dengan jumlah semasa.</span> ' +
        '<button type="button" class="btn btn--sm btn--gold" data-laluan="krisis">Buka</button></div>';
    } catch (e) { return ''; }
  }
  async function krisis() {
    var md = U().modal; if (!md) { return; }
    for (var i = 0; i < 20; i++) {
      var p = S.loadPlayer(), r = LL.ringkasanKrisis(p); if (!r) { return; }
      var k = r.krisis, isi = '<p>Agong meminta setiap Ahli Parlimen menamakan calon Perdana Menteri. Anda perlu <b>' + r.perlu + '</b> daripada ' + r.kerusi + ' Akuan Berkanun (SD).</p>' + bar(r) +
        '<div class="ll-langkah"><span class="is-on">1. Kumpul SD (pusingan ' + r.pusingan + ' / ' + r.maksPusingan + ')</span><span>2. Menghadap Agong</span><span>3. Angkat sumpah</span></div>' +
        (k.log && k.log.length ? '<p class="note">' + k.log.slice(-3).map(esc).join('<br>') + '</p>' : '') +
        '<p class="note">Tindakan pusingan ini: baki ' + r.baki + '.</p><ul class="acara__pil">' + r.tindakan.map(function (t) {
          var kos = (t.ap ? t.ap + ' AP' : '') + (t.myr ? 'RM ' + rm(t.myr) : ''), hasil = t.sd ? '+' + t.sd + ' SD' + (t.peluang < 100 ? ' · peluang ' + t.peluang + '%' : '') : 'elak SD beralih';
          return opsi(t.id, t.ikon + ' ' + esc(t.nama) + ' <span class="ll-kos">' + kos + '</span>', esc(t.huraian) + ' · ' + hasil + (t.integriti ? ' · ⚠️ Integriti ' + t.integriti : '') + (t.sebab ? ' · ' + esc(t.sebab) : ''), t.boleh);
        }).join('') + opsi('pusingan', r.pusingan >= r.maksPusingan ? '👑 Menghadap Agong' : '⏭️ Tamat pusingan ' + r.pusingan, r.pusingan >= r.maksPusingan ? 'Agong mengesahkan sokongan satu per satu (1–4 SD boleh ditarik balik).' : 'Saingan terus mengumpul SD; Ahli Parlimen parti boleh beralih jika tidak dikukuhkan.', true) + '</ul>';
      var id = await md({ tajuk: '📜 Krisis Majoriti: Akuan Berkanun', isi: isi, butang: [] });
      if (!id) { lapor({ ok: true, mesej: 'Krisis majoriti masih berjalan. Buka semula dari banner.' }); return; }
      var h = id === 'pusingan' ? LL.pusinganSeterusnya() : LL.tindakKrisis(id);
      if (!h.ok) { if (U().toast) { U().toast(h.ralat, 'ralat'); } continue; }
      if (h.selesai) { if (U().render) { U().render(); } await md({ tajuk: h.jaya ? '👑 Perdana Menteri Malaysia' : '📜 Majoriti tidak dicapai', isi: '<p>' + esc(h.mesej) + '</p>' }); return; }
      if (U().toast) { U().toast(h.mesej, h.berjaya === false ? 'ralat' : 'ok'); }
    }
  }

  /* ---------- 3. Calon kompromi selepas PRU ---------- */
  /** Pulang true jika pemain dilantik PM / TPM (lobi kabinet tidak perlu dibuka). */
  async function kompromi() {
    var md = U().modal, c = LL.semakKompromi(); if (!c || !md) { return false; }
    var isi = '<div class="banner banner--gold"><strong>Presiden parti bukan Ahli Parlimen</strong><span>Parti perlu mencalonkan pemimpin lain sebagai Perdana Menteri.</span></div>' +
      '<table class="ll-t"><tr><th>Calon (Ahli Parlimen)</th><th class="r">Skor</th></tr>' + c.calon.map(function (x) {
        return '<tr' + (x.pemain ? ' class="is-anda"' : '') + '><td>' + (x.pemain ? '<b>Anda</b>' : nm(x.nama)) + ' · ' + esc(x.tag) + '</td><td class="r">' + (x.skor ? x.skor : '— <span class="note">bukan Ahli Parlimen</span>') + '</td></tr>';
      }).join('') + '</table><p class="note">Peluang dicalonkan ± <b>' + c.peluang + '%</b>' + (c.gabungan < 100 ? '; persetujuan rakan gabungan ± ' + c.gabungan + '% (gagal: Timbalan Perdana Menteri)' : '') + '. Gagal dicalonkan: lobi kabinet seperti biasa.</p><ul class="acara__pil">' +
      opsi('terima', '👑 Tawarkan diri sebagai calon PM', 'Tanpa kos', true) + opsi('tolak', '🤝 Sokong calon lain', 'Teruskan ke lobi kabinet', true) + '</ul>';
    var id = await md({ tajuk: '👑 Siapa jadi Perdana Menteri?', isi: isi, butang: [] });
    var r = LL.jawabKompromi(id === 'terima' ? 'terima' : 'tolak');
    if (!r.ok) { return false; }
    if (U().render) { U().render(); }
    await md({ tajuk: r.hasil === 'PM' ? '👑 Perdana Menteri Malaysia' : r.hasil === 'TPM' ? '🤝 Timbalan Perdana Menteri' : '🗳️ Pencalonan PM', isi: '<p>' + esc(r.mesej) + '</p>' });
    return r.hasil === 'PM' || r.hasil === 'TPM';
  }

  async function selepasBulan(peristiwa) {
    if (!(peristiwa || []).some(function (e) { return e && e.jenis === 'krisis_pm' && /meletak jawatan/.test(e.mesej || ''); })) { return; }
    if (LL.krisisSemasa(S.loadPlayer())) { await krisis(); }
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-laluan]') : null; if (!b || b.disabled) { return; }
    var a = b.getAttribute('data-laluan');
    if (a === 'krisis') { krisis(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.ll-kad{border:2px solid var(--line,#111);border-radius:10px;padding:6px 8px;margin:8px 0}.ll-h{font-weight:800;font-size:.85rem;margin:0 0 4px}' +
    '.ll-t{width:100%;border-collapse:collapse;font-size:.8rem}.ll-t td,.ll-t th{border-bottom:1px dashed #bbb;padding:3px 4px;text-align:left}.ll-t .r{text-align:right}.ll-t tr.is-anda{background:rgba(245,180,0,.18)}' +
    '.ll-tag{display:inline-block;border:1.5px solid currentColor;border-radius:10px;padding:0 6px;line-height:1.35;font-size:.7rem;font-weight:700;margin:1px 0}.neg{color:#b3261e}' +
    '.ll-bar{display:flex;height:20px;border:2px solid var(--line,#111);border-radius:6px;overflow:hidden;font-size:.68rem;font-weight:800;background:#ddd;margin:6px 0 2px}.ll-bar span{display:flex;align-items:center;justify-content:center;color:#fff;white-space:nowrap;overflow:hidden}' +
    '.ll-langkah{display:flex;gap:4px;margin:6px 0}.ll-langkah span{flex:1;text-align:center;border:2px solid var(--line,#111);border-radius:8px;font-size:.72rem;padding:3px}.ll-langkah .is-on{background:#F2B705;color:#111}.ll-kos{font-size:.75rem;opacity:.8}';
  W.document.head.appendChild(st);
  W.MyPolitikLaluanUI = { htmlCalonMB: htmlCalonMB, banner: banner, krisis: krisis, kompromi: kompromi, selepasBulan: selepasBulan };
})(window);
