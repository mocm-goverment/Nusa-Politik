/* ==========================================================================
   Nusa Politik — js/saudara-ui.js   (v16.65, maklum balas baris 205)
   Tetingkap keputusan keluarga (umur 18, tukar kerjaya, sakit, takziah, kes mahkamah) dan butiran kad adik-beradik (Profil › Keluarga).
   Logik: js/saudara.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikSaudara, S = W.MyPolitikSave, sibuk = false; if (!M || !S) { return; } var C = M.CONFIG;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function t(s) { return '<span>' + esc(s) + '</span>'; }
  function nm(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function rm(n) { return S.kosSebenar(S.loadPlayer(), n).toLocaleString('en'); }
  function ps(n) { return Math.round(n * 100) + '%'; }
  function tanda(n) { return (n > 0 ? '+' : '−') + Math.abs(n); }
  function gab(l) { return l.map(t).join(' · '); }
  var KERJA = { kontraktor: 'Kontraktor', guru: 'Guru', penjawat: 'Penjawat awam', politik: 'Ahli politik' };
  function opsi() {
    return {
      umur18: { ijazah: ['🎓', 'Sambung ijazah', [C.IJAZAH.tahun + ' tahun', 'RM ' + rm(C.IJAZAH.myr) + ' setahun', 'Hubungan ' + tanda(C.IJAZAH.hub)]], kerja: ['🛠️', 'Terus bekerja', ['Guru, kontraktor atau penjawat awam']], politik: ['🗳️', 'Sertai parti anda', ['Bermula sebagai ahli biasa']], biar: ['🤷', 'Biar dia pilih sendiri', ['Tiada kos']] },
      tukar: { sokong: ['👍', 'Sokong dan bawa masuk parti', [C.TUKAR.sokong.ap + ' AP', 'Hubungan ' + tanda(C.TUKAR.sokong.hub), 'Risiko nepotisme ' + ps(C.TUKAR.sokong.nepo)]], serah: ['🤷', 'Serah kepada dia', ['Dia pilih parti sendiri']], tunggu: ['✋', 'Minta dia tunggu', ['Hubungan ' + tanda(C.TUKAR.tunggu.hub)]] },
      sakit: { rawat: ['💊', 'Biayai rawatan pakar', ['RM ' + rm(C.SAKIT.rawat.myr), 'Peluang pulih ' + ps(C.SAKIT.rawat.pulih)]], teman: ['🙏', 'Temani di hospital', [C.SAKIT.teman.ap + ' AP', 'Peluang pulih ' + ps(C.SAKIT.teman.pulih), 'Hubungan ' + tanda(C.SAKIT.teman.hub)]], kerja: ['💼', 'Teruskan kerja', ['Peluang pulih ' + ps(C.SAKIT.kerja.pulih), 'Hubungan ' + tanda(C.SAKIT.kerja.hub)]] },
      duka: { bantu: ['🤲', 'Bantu anak-anaknya', ['RM ' + rm(C.DUKA.bantu.myr), 'Keharmonian ' + tanda(C.DUKA.bantu.harmoni), 'Akar Umbi ' + tanda(C.DUKA.bantu.akar)]], doa: ['🕊️', 'Adakan majlis doa', ['Tiada kos']] },
      kes: { biar: ['⚖️', 'Biar mahkamah putuskan', ['Integriti ' + tanda(C.KES.biar.integriti), 'Hubungan ' + tanda(C.KES.biar.hub)]], peguam: ['👨‍⚖️', 'Bayar peguam terbaik', ['RM ' + rm(C.KES.peguam.myr), 'Peluang disabitkan ' + ps(C.KES.sabit + C.KES.peguam.sabit)]], putus: ['📣', 'Putuskan hubungan', ['Reputasi ' + tanda(C.KES.putus.rep), 'Hubungan ' + tanda(C.KES.putus.hub)]], tekan: ['🤫', 'Tekan pegawai siasatan', ['Salah guna kuasa', 'Integriti ' + tanda(C.KES.tekan.integriti), 'Risiko SPRM ' + tanda(C.KES.tekan.sprm), ps(C.KES.tekan.bocor) + ' bocor']] }
    };
  }
  var TAJUK = { umur18: '🎒 Sudah 18 tahun', tukar: '🔀 Mahu masuk politik', sakit: '🏥 Sakit tenat', duka: '🕊️ Takziah', kes: '⚖️ Kes mahkamah' };
  function isi(e) {
    var h = '<p><b>' + t(e.label) + ' ' + nm(e.nama) + '</b> · ' + t(e.umur + ' tahun') + '</p>';
    if (e.jenis === 'umur18') { h += '<p>Apa nasihat anda? Dia mungkin memilih jalan lain. Hubungan yang baik membuat dia lebih mendengar.</p>'; }
    if (e.jenis === 'tukar') { h += '<p>Dia mahu meninggalkan kerja sekarang dan berkhidmat dalam politik.</p>' + kv('Kerja sekarang', t(KERJA[e.kerja] || '')); }
    if (e.jenis === 'sakit') { h += '<p>Dia dimasukkan ke hospital. Doktor meminta keluarga membuat keputusan.</p>'; }
    if (e.jenis === 'duka') { h += '<p>Dia telah meninggal dunia. Semoga keluarga anda tabah.</p>' + kv('Stres', '+' + C.DUKA.stres) + kv('Cuti berkabung', t('Kos AP separuh bulan ini')); }
    if (e.jenis === 'kes') { h += '<p>Dia didakwa menerima rasuah. Keputusan mahkamah dijangka dalam 3 bulan.</p>' + kv('Jumlah', '<span data-i18n-skip>RM ' + Number(e.rm || 0).toLocaleString('en') + '</span>') + kv('Peluang disabitkan', '<span data-i18n-skip>' + ps(C.KES.sabit) + '</span>'); }
    return h + '<ul class="acara__pil">' + e.pilihan.map(function (v) { var o = opsi()[e.jenis][v], s = e.sebab[v]; return '<li><button type="button" class="acara__opsi" data-pilih="' + v + '"' + (s ? ' disabled' : '') + '><b>' + o[0] + ' <span>' + o[1] + '</span></b><small>' + gab(o[2]) + (s ? ' · ' + t(s) : '') + '</small></button></li>'; }).join('') + '</ul>';
  }
  var api = { selepasBulan: async function () {
    if (sibuk || !U().modal || (W.navigator.webdriver && !W.__UJI_SAUDARA__)) { return; } sibuk = true;
    try { for (var i = 0; i < 3; i++) { var e = M.semasa(S.loadPlayer()); if (!e) { break; } var v = await U().modal({ tajuk: TAJUK[e.jenis], isi: isi(e), butang: [] }); if (!v) { break; } var r = M.jawab(v); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? r.nada : 'ralat'); } if (U().render) { U().render(); } } } finally { sibuk = false; }
  },
  /** Baris tambahan kad adik-beradik atau ibu bapa. */
  butiran: function (p, id) {
    try {
      var b = M.butiran(p, id), h = ''; if (!b) { return ''; } if (b.belajar) { h += kv('Pengajian', t(b.belajar.nama) + ' · ' + t('tamat ' + b.belajar.siap)); } else if (b.didik) { h += kv('Pendidikan', t(b.didik)); } if (b.sayap) { h += kv('Jawatan sayap', t(b.sayap)); } if (b.kes) { h += kv('Kes mahkamah', t('keputusan dalam ' + b.kes + ' bulan')); }
      if (b.penjara) {
        var j = b.penjara, G = C.PENGARUH; h += kv('🔒 <span>Hukuman penjara</span>', t(j.tahun + ' tahun')) + kv('Baki hukuman', t(j.baki + ' bulan')) + '<div class="kl-calon"><button type="button" class="btn btn--sm" data-sdr="ampun:' + id + '"' + (j.ampun ? ' disabled title="' + esc(j.ampun) + '"' : '') + '>📜 <span>Mohon pengampunan</span> · <span data-i18n-skip>' + C.AMPUN.ap + ' AP</span></button><button type="button" class="btn btn--sm" data-sdr="pengaruh:' + id + '"' + (j.pengaruh ? ' disabled title="' + esc(j.pengaruh) + '"' : '') + '>🤫 <span>Guna pengaruh</span></button></div>' +
          '<small>' + gab(['Pengampunan: dibuka selepas separuh hukuman', 'peluang ' + ps(C.AMPUN.peluang)]) + '<br>' + gab(['Guna pengaruh: hanya PM atau Menteri', 'peluang ' + ps(G.peluang), 'Integriti ' + tanda(G.integriti), 'Risiko SPRM ' + tanda(G.sprm), ps(G.bocor) + ' bocor']) + '</small>';
      }
      if (b.riw.length) { h += '<details class="pg-det"><summary>📋 <span>Riwayat hidup</span></summary><ul class="um-l">' + b.riw.slice().reverse().map(function (z) { return '<li><b data-i18n-skip>' + z.t + '</b> · ' + t(z.e) + '</li>'; }).join('') + '</ul></details>'; } return h;
    } catch (e) { return ''; }
  },
  arwah: function (p) { var l = (p && p.keluarga && p.keluarga.arwah || []).filter(function (z) { return z.label !== 'Bapa' && z.label !== 'Ibu'; }); return l.length ? '<details class="pg-det"><summary>🕊️ <span>Dalam kenangan</span></summary>' + l.map(function (z) { return kv(t(z.label) + ' ' + nm(z.nama), '<span data-i18n-skip>' + z.lahir + '–' + z.wafat + '</span>'); }).join('') + '</details>' : ''; } };
  W.document.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-sdr]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-sdr').split(':');
    if (a[0] === 'pengaruh') { var ya = await U().modal({ tajuk: '🤫 Guna pengaruh?', isi: '<p>Anda menyalahgunakan kuasa untuk membebaskan ahli keluarga. Jika bocor, SPRM membuka siasatan terhadap anda.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--danger' }] }); if (!ya) { return; } }
    var r = M.penjara(a[1], a[0]); if (r.ok && W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.bocor ? 'ralat' : r.lulus ? 'ok' : 'info') : 'ralat'); U().render();
  });
  W.NusaSaudaraUI = api;
})(window);
