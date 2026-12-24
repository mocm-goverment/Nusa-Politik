/* ==========================================================================
   Nusa Politik — js/lebih-ui.js   (v16.19)
   Kerja lebih masa: jalur dalam Tindakan › Utama dan tetingkap pengesahan.
   Peraturan dan angka dalam js/stress.js (CONFIG.LEBIH).
   ========================================================================== */
(function (W) {
  'use strict';
  function S() { return W.MyPolitikSave; }
  function T() { return W.MyPolitikStres; }

  function kad(p) {
    var c = T() && T().semakLebih ? T().semakLebih(p) : null; if (!c || c.kod === 'tamat' || c.kod === 'penjara') { return ''; }
    if (!c.boleh) {
      var letih = c.kod === 'letih';
      return '<div class="lm lm--tutup' + (letih ? ' lm--letih' : '') + '" data-lebih="' + c.kod + '"><span aria-hidden="true">' + (letih ? '🥵' : '🌙') + '</span><div><b>' + (letih ? 'Terlalu letih untuk kerja lebih masa' : 'Kerja lebih masa') + '</b><small>' + c.sebab + '</small></div></div>';
    }
    return '<div class="lm" data-lebih="buka"><span aria-hidden="true">🌙</span><div><b>Kerja lebih masa</b><small>+1 AP, Stress +' + c.kos + '</small></div>' +
      '<button type="button" class="btn btn--gold btn--sm" data-act="lebih-masa" data-fk="lebih">Buka</button></div>';
  }

  async function buka() {
    var U = W.NusaUI, p = S().loadPlayer(), c = T().semakLebih(p); if (!c.boleh) { U.toast(c.sebab, 'ralat'); return; }
    var isi = '<p>Bekerja hingga lewat malam. AP bertambah sekarang, badan menanggung kemudian.</p><div class="lm-tg">' + c.senarai.map(function (x, i) {
      var k = i < c.kali ? 'is-lepas' : i === c.kali ? 'is-kini' : '';
      return '<div class="lm-k ' + k + '"><small>Kali ke-' + (i + 1) + '</small><b>+1 AP</b><em>Stress +' + x + '</em><small>' + (i < c.kali ? '✓ Diambil' : i === c.kali ? 'Pilihan sekarang' : '🔒 Belum dibuka') + '</small></div>';
    }).join('') + '</div><div class="lm-uj"><div><small>AP</small><b data-i18n-skip>' + c.ap + ' → ' + (c.ap + 1) + '</b></div><div><small>Stress</small><b data-i18n-skip>' + c.stress + ' → ' + c.stressBaru + '</b></div><div><small>Tahap</small><b>' + c.label + '</b></div></div>' +
      '<div class="lm-sk" aria-hidden="true"><i></i><i></i><i></i><i></i><u style="left:' + c.stressBaru + '%"></u></div><div class="lm-skl" aria-hidden="true" data-i18n-skip><span style="left:0">0</span><span style="left:40%">40</span><span style="left:60%">60</span><span style="left:80%">80</span></div>' +
      '<p>⚠️ Lebih 40, Kesihatan berhenti pulih. Lebih 60, Kesihatan mula merosot.</p>';
    var ya = await U.modal({ tajuk: '🌙 Kerja lebih masa', isi: isi, butang: [{ label: 'Batal', nilai: false }, { label: 'Ambil +1 AP', nilai: 'ya', kelas: 'btn--gold' }] });
    if (ya !== 'ya') { return; }
    var r = T().kerjaLebih(); U.render(); if (!r.ok) { U.toast(r.ralat, 'ralat'); }   // jaya: notifikasi perubahan (paparan.js) sudah menunjukkan AP dan Stress
  }
  W.NusaLebihUI = { kad: kad, buka: buka };
})(window);
