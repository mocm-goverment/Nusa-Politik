/* ==========================================================================
   Nusa Politik — js/runding-ui.js   (v15.22)
   Modal mini game Rundingan Kerusi (3 pusingan, satu kad setiap pusingan) dan keputusan.
   Dipanggil dari modal PRK / pencalonan PRU (pru-ui.js) dan butang Runding Kerusi Negeri (app.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var RD = W.MyPolitikRunding, S = W.MyPolitikSave;
  if (!RD || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function toast(m, j) { if (U().toast) { U().toast(m, j); } }
  function opsi(k) {
    return '<li><button type="button" class="acara__opsi' + (k.boleh ? '' : ' is-off') + '" data-pilih="' + esc(k.id) + '"' + (k.boleh ? '' : ' disabled') + '><b>' + k.ikon + ' <span>' + esc(k.nama) + '</span> <span class="rd-nilai">' + esc(k.nilai) + '</span></b><small>' + esc(k.ket) + '</small></button></li>';
  }
  function hati(a) { var h = ''; for (var i = 0; i < RD.CONFIG.SABAR; i++) { h += i < a.sabar ? '♥' : '♡'; } return h; }
  function isiPusingan(a, sebelum) {
    var w = Math.max(0, Math.min(100, a.persetujuan));
    return (sebelum ? '<p class="note">' + esc(sebelum) + '</p>' : '') +
      '<div class="rd-npc">🧑‍💼 <b><span>Wakil</span> <span data-i18n-skip>' + esc(a.namaRakan) + '</span>:</b> <span>' + esc(a.ayat || '') + '</span></div>' +
      '<div class="kv"><span>Persetujuan</span><b>' + a.persetujuan + ' / ' + a.sasaran + '</b></div>' +
      '<div class="rd-bar"><i style="width:' + w + '%"></i><span class="rd-sas" style="left:' + a.sasaran + '%"></span></div>' +
      '<div class="kv"><span>Kesabaran rakan</span><b class="rd-hati" aria-label="' + a.sabar + '/' + RD.CONFIG.SABAR + '">' + hati(a) + '</b></div>' +
      '<div class="kv"><span>Kekuatan tuntutan <span data-i18n-skip>' + esc(a.namaRakan) + '</span></span><b><span>' + esc(a.tuntutan.label) + '</span>' + (a.tuntutan.ket ? ' (<span>' + esc(a.tuntutan.ket) + '</span>)' : '') + '</b></div>' +
      '<p class="note">Pilih satu kad:</p><ul class="acara__pil">' + a.kad.map(opsi).join('') + '</ul>';
  }
  function sk(t) { return '<span data-i18n-skip>' + esc(t) + '</span>'; }
  function mesejH(h) {
    var rk = RD.namaParti(h.rakan), pt = (S.loadPlayer() || {}).parti || '';
    if (h.tamat === 'berjaya') { return '<span>Rundingan berjaya</span>: ' + sk(rk) + ' <span>bersetuju menyerahkan kerusi</span> ' + sk(h.kerusi) + ' <span>kepada</span> ' + sk(pt) + '.'; }
    return '<span>' + (h.tamat === 'putus' ? 'Rundingan putus' : 'Rundingan gagal') + '</span>: <span>kerusi</span> ' + sk(h.kerusi) + ' <span>kekal untuk</span> ' + sk(rk) + '.';
  }
  function isiHasil(h) {
    var ok = h.tamat === 'berjaya';
    return '<p class="acara__ikon" aria-hidden="true">' + (ok ? '✅' : h.tamat === 'putus' ? '💥' : '❌') + '</p><p><b>' + mesejH(h) + '</b></p>' +
      '<div class="kv"><span>Persetujuan</span><b>' + h.persetujuan + ' / ' + h.sasaran + '</b></div>' +
      (ok ? '<div class="kv"><span>Kerusi</span><b><span>kuota</span> <span data-i18n-skip>' + esc(W.MyPolitikSave.loadPlayer().parti || '') + '</span> (' + (h.sumber === 'ps' ? '<span>kekal</span>' : h.sumber === 'prk' ? '<span>PRK ini</span>' : '<span>PRU semasa</span>') + ')</b></div>' : '') +
      (ok && h.tukar ? '<div class="kv"><span>Ditukar</span><b><span data-i18n-skip>' + esc(h.tukar.nama) + '</span> → <span data-i18n-skip>' + esc(RD.namaParti(h.rakan)) + '</span> (<span>PRU seterusnya</span>)</b></div>' : '') +
      (ok && h.dunKongsi ? '<div class="kv"><span>Kongsi DUN</span><b><span>satu DUN kepada</span> <span data-i18n-skip>' + esc(RD.namaParti(h.rakan)) + '</span></b></div>' : '') +
      (h.hubungan ? '<div class="kv"><span>Hubungan gabungan</span><b class="' + (h.hubungan < 0 ? 'neg' : 'pos') + '">' + (h.hubungan > 0 ? '+' : '') + h.hubungan + '</b></div>' : '') +
      '<div class="kv"><span>IP</span><b class="' + (h.ip < 0 ? 'neg' : 'pos') + '">' + (h.ip > 0 ? '+' : '') + h.ip + '</b></div>' +
      (ok ? '<p class="note">Syarat lain pencalonan (IP, jawatan) masih terpakai.</p>' : '');
  }
  var sibuk = false;
  /** Mula (atau sambung) rundingan. Pulang hasil akhir atau null. */
  async function main(sumber, jenis) {
    if (sibuk || !U().modal) { return null; }
    sibuk = true;
    try {
      var r = RD.ringkasan(S.loadPlayer());
      if (!r.aktif) { var m = RD.mula(sumber, jenis); if (!m.ok) { toast(m.ralat, 'ralat'); return null; } }
      var sebelum = '';
      for (var g = 0; g < 8; g++) {
        var a = RD.ringkasan(S.loadPlayer()).aktif; if (!a) { break; }
        var pil = await U().modal({ tajuk: '🤝 Rundingan Kerusi · ' + a.kerusi + ' (' + a.pusingan + ' / ' + a.maksPusingan + ')', isi: isiPusingan(a, sebelum), butang: [] });
        if (!pil) { toast('Rundingan ditangguh. Sambung semula daripada butang rundingan.', 'ok'); return null; }
        var h = RD.main(pil); if (!h.ok) { toast(h.ralat, 'ralat'); continue; }
        if (U().render) { U().render(); }
        if (h.tamat) { await U().modal({ tajuk: '🤝 Keputusan Rundingan', isi: isiHasil(h.hasil), butang: [{ label: 'OK', nilai: true, kelas: 'btn--gold' }] }); return h.hasil; }
        sebelum = '+' + h.naik + ' persetujuan.';
      }
      return null;
    } finally { sibuk = false; if (U().render) { U().render(); } }
  }
  /** Teks pilihan untuk modal PRK / PRU. Pulang null jika tidak relevan. */
  function pilihan(p, sumber, jenis, sebab) {
    if (!p || !(sebab || []).some(RD.sebabKuota)) { return null; }
    var r = RD.ringkasan(p), c = RD.semak(p, sumber, jenis), kx = c.kx || {};
    if (r.aktif && r.aktif.jenis === jenis) { return { boleh: true, tajuk: '🤝 Sambung rundingan dengan ' + RD.namaParti(r.aktif.rakan), kecil: 'Pusingan ' + r.aktif.pusingan + ' / ' + RD.CONFIG.PUSINGAN }; }
    if (!kx.rakan) { return null; }
    return { boleh: c.boleh, tajuk: '🤝 Runding kerusi dengan ' + RD.namaParti(kx.rakan), kecil: RD.CONFIG.AP + ' AP · sekali bagi ' + (sumber === 'prk' ? 'PRK ini' : 'PRU ini') + ' · mini game ' + RD.CONFIG.PUSINGAN + ' pusingan. Berjaya: kerusi jadi kuota ' + p.parti + ' (syarat IP kekal)' + (c.boleh ? '' : '<br>' + esc(c.sebab)) };
  }
  W.NusaRundingUI = { main: main, pilihan: pilihan };
})(typeof window !== 'undefined' ? window : this);
