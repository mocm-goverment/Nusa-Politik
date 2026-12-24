/* ==========================================================================
   Nusa Politik — js/rizab-ui.js   (v14.92)
   Kad "🏦 Dana Rizab Kerajaan" (tab Tindakan › 💼 Kerajaan, pemegang jawatan kerajaan sahaja).
   ========================================================================== */
(function (W) {
  'use strict';
  var RZ = W.MyPolitikRizab, S = W.MyPolitikSave;
  if (!RZ || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }

  function kad(p) {
    if (!p || p.tamat) { return ''; }
    var r = RZ.ringkasan(p); if (!r) { return ''; }
    var C = RZ.CONFIG, A = C.AUDIT, P9 = C.S409;
    var h = '<section class="card rz-kad"><h2 class="card__title">🏦 Dana Rizab Kerajaan</h2>' +
      (r.jawatan ? '<div class="kv"><span>Jawatan</span><b data-i18n-skip>' + esc(r.jawatan) + '</b></div>' : '') +
      '<div class="kv"><span>Akses</span><b>' + esc(r.sumber) + ' · had ' + rm(r.had) + '</b></div>' +
      '<div class="kv"><span>Risiko SPRM</span><b class="neg">' + r.risiko + '%</b></div>' +
      '<div class="rz-bar"><i style="width:' + r.risiko + '%"></i></div>' +
      '<div class="kv"><span>Dana rizab diambil (bukti)</span><b>' + rm(r.bukti) + '</b></div>' +
      (r.yayasan ? '<div class="kv"><span>Dana "yayasan" (kempen PRU)</span><b>' + rm(r.yayasan) + ' · sokongan +' + r.bonusYayasan + '</b></div>' : '') +
      '<p class="note">Sekali setiap ' + r.jeda + ' bulan. Wang diambil menjadi bukti dalam kes SPRM (surat → audit → siasatan → dakwaan).</p>' +
      '<p class="rz-h">Pilih cara</p><div class="rz-pil">' + r.cara.map(function (c) {
        return '<button type="button" class="btn btn--ghost rz-btn" data-rizab="' + c.id + '"' + (c.boleh ? '' : ' disabled') + '><b>' + c.ikon + ' ' + esc(c.nama) + '</b><small>' +
          '+' + rm(c.nilai) + (c.id === 'yayasan' ? ' dana kempen PRU' : ' tunai') + ' · ' + c.ap + ' AP · Risiko SPRM +' + c.risiko + ' · Tadbir Urus ' + c.tadbir + (c.akar ? ' · Akar Umbi +' + c.akar : '') + '</small>' +
          (c.boleh ? '' : '<small class="rz-sebab">' + esc(c.sebab) + '</small>') + '</button>';
      }).join('') +
      (r.bukti ? '<button type="button" class="btn btn--gold rz-btn" data-rizab="pulang"' + (r.pulang.boleh ? '' : ' disabled') + '><b>🔙 Pulangkan dana (sebelum didakwa)</b><small>Bayar ' + rm(r.pulang.kos) + ' · Risiko SPRM ' + C.PULANG.risiko + ' · bukti rizab dipadam</small>' +
        (r.pulang.sebab ? '<small class="rz-sebab">' + esc(r.pulang.sebab) + '</small>' : '') + '</button>' : '') + '</div>' +
      '<p class="rz-h">Pendedahan & hukuman</p>' +
      '<p class="note"><span>📰 Laporan Ketua Audit Negara (bulan ' + A.bulan + '): peluang terdedah ' + r.peluangAudit + '%.</span> <span>🕵️ Pemberi maklumat: ' + Math.round(C.MAKLUMAT.peluang * 100) + '% sebulan.</span></p>' +
      '<p class="note">⚖️ Pecah Amanah Jenayah oleh penjawat awam (Seksyen 409 Kanun Keseksaan): penjara ' + P9.min + '–' + P9.maks + ' tahun, denda, wang rizab dilucut hak, jawatan kerajaan dilucutkan, hilang kelayakan bertanding 5 tahun selepas bebas.</p>' +
      '<p class="note">⚠️ Had, risiko dan peluang ialah anggaran permainan. Sebatan tidak dimodelkan.</p>';
    return h + '</section>';
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-rizab]') : null; if (!b || b.disabled) { return; }
    var id = b.getAttribute('data-rizab'), r = id === 'pulang' ? RZ.pulang() : RZ.ambil(id);
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.rz-kad{padding:10px 12px}.rz-h{font-weight:800;font-size:.85rem;margin:10px 0 4px}.rz-kad .neg{color:#c0392b}' +
    '.rz-bar{height:10px;border:2px solid var(--border,#111);border-radius:6px;background:#ddd;overflow:hidden;margin:4px 0}.rz-bar i{display:block;height:100%;background:#c0392b}' +
    '.rz-pil{display:grid;gap:6px}.rz-btn{display:block;text-align:left;white-space:normal;height:auto;padding:6px 8px}.rz-btn small{display:block;font-weight:400;font-size:.74rem}.rz-sebab{color:#c0392b}';
  W.document.head.appendChild(st);
  W.MyPolitikRizabUI = { kad: kad };
})(window);
