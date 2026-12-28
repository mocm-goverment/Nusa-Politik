/* ==========================================================================
   Nusa Politik — js/kampus-ui.js   (v16.53, baris 165, 170, 172, 173)
   Kad kampus Sarjana Muda: Belajar, Persatuan, MPP, Politik luar, Rekod. Dipanggil oleh js/profesional-ui.js. Logik: js/kampus.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, K = W.MyPolitikKampus, M = W.MyPolitikProfesional, S = W.MyPolitikSave, tab = 'belajar'; if (!K || !M || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function t(s) { return '<span>' + s + '</span>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function meter(n, l, kls) { return '<div class="pfk-m' + (kls ? ' ' + kls : '') + '"><div><span>' + l + '</span><b data-i18n-skip>' + n + '</b></div><i role="img" aria-label="' + l + ' ' + n + '"><u style="width:' + n + '%"></u></i></div>'; }
  function opsi(a, ik, nm, sb, kn, mati) { return '<button type="button" class="pfk-o" data-kps="' + a + '"' + (mati ? ' disabled' : '') + '><i aria-hidden="true">' + ik + '</i><span class="pfk-t"><b>' + nm + '</b>' + (sb ? '<small>' + sb + '</small>' : '') + '</span>' + (kn ? '<em>' + kn + '</em>' : '') + '</button>'; }
  function kunci(s) { return '🔒 ' + t(esc(s)); }
  function senarai(k, kump) { return k.aktiviti.filter(function (a) { return a.kump === kump; }).map(function (a) { return opsi('buat:' + a.id, a.ikon, a.nama, a.sebab && !/^AP/.test(a.sebab) ? kunci(a.sebab) : (a.peluang ? t('Peluang ' + a.peluang + '%') + ' · ' : '') + a.kesan.map(t).join(' · '), a.ap + ' AP', !!a.sebab); }).join(''); }

  var TAB = [['belajar', '📖', 'Belajar'], ['kampus', '🏕️', 'Kampus'], ['mpp', '🗳️', 'MPP'], ['luar', '🚩', 'Politik'], ['rekod', '🏆', 'Rekod']];
  /** belajar = HTML bahagian pengajian daripada js/profesional-ui.js. */
  function kad(p, x, belajar) {
    var k = x.kampus, h = '', isi = { belajar: belajar };
    if (k.peristiwa) { h += '<section class="card pfk kps-e"><h2 class="card__title">' + k.peristiwa.ikon + ' ' + t(k.peristiwa.tajuk) + '</h2><p class="note">' + k.peristiwa.isi + '</p>' + k.peristiwa.pilih.map(function (z, i) { return opsi('jawab:' + i, ['🅰️', '🅱️', '🅾️'][i], z.nama, z.kesan.map(t).join(' · ') || 'Tiada kesan', '', !z.boleh); }).join('') + '</section>'; }
    isi.kampus = kv('Peranan persatuan', k.persatuanNama ? t(k.persatuanNama) : 'Belum menyertai') + (k.persatuan < 2 ? opsi('persatuan', '🙌', k.persatuan ? 'Bertanding Presiden persatuan' : 'Jadi AJK persatuan', k.sebabPersatuan && !/^AP/.test(k.sebabPersatuan) ? kunci(k.sebabPersatuan) : 'Membuka peristiwa pengurusan persatuan', '1 AP', !!k.sebabPersatuan) : '') + senarai(k, 'kampus');
    isi.mpp = (k.mppNama ? kv('Jawatan sekarang', t(k.mppNama)) : '') + '<p class="note">' + (k.buka ? '🗳️ ' + t('Pilihan raya kampus dibuka giliran ini.') : t('Pilihan raya kampus diadakan sekali setahun, pada giliran kedua semester ganjil.')) + '</p>' +
      k.calon.map(function (c) { return opsi('tanding:' + c.aras, ['', '👤', '📌', '🥈', '👑'][c.aras], c.nama, c.kini ? 'Jawatan anda sekarang' : c.sebab ? kunci(c.sebab) : t('Peluang ' + c.peluang + '%'), '2 AP', !!c.sebab || c.kini); }).join('') +
      opsi('belia', '🇲🇾', 'Wakil mahasiswa kebangsaan', k.belia ? 'Sudah dilantik' : k.sebabBelia && !/^AP/.test(k.sebabBelia) ? kunci(k.sebabBelia) : 'Pelantikan peringkat kebangsaan', '3 AP', !!k.sebabBelia) + '<h3>Tugas dan kempen</h3>' + senarai(k, 'mpp');
    var pr = M.partiSesuai(p); isi.luar = '<p class="note">⚠️ ' + t('Setiap aktiviti menambah mata disiplin. 40: surat amaran. 70: digantung satu semester. 100: dibuang universiti.') + '</p>' + senarai(k, 'luar') + '<h3>Sayap pemuda parti</h3>' +
      (k.parti ? kv('Penyokong', '<span data-i18n-skip data-jenama-skip>' + esc(k.parti) + '</span>') + '<p class="note">' + t('Parti ini akan menjemput anda selepas tamat pengajian.') + '</p>' + opsi('parti:', '🚪', 'Keluar daripada sayap pemuda', '', '1 AP', p.ap < 1) : '<div class="kps-p">' + pr.map(function (z) { return '<button type="button" class="btn btn--sm" data-kps="parti:' + z.kod + '"' + (p.ap < 1 || k.gantung ? ' disabled' : '') + ' data-i18n-skip data-jenama-skip>' + esc(z.kod) + '</button>'; }).join('') + '</div>');
    isi.rekod = '<ol class="kps-l">' + K.ARAS.map(function (n, i) { return '<li class="' + (i === k.aras ? 'is-kini' : i < k.aras ? 'is-siap' : '') + '"><b data-i18n-skip>' + (i < k.aras ? '✓' : i + 1) + '</b><span>' + n + '</span></li>'; }).join('') + '</ol><h3>Pencapaian mahasiswa</h3>' + K.TROFI.map(function (z) { var ada = k.trofi.indexOf(z.id) >= 0; return '<div class="kps-t' + (ada ? ' is-ada' : '') + '"><i aria-hidden="true">' + (ada ? z.ikon : '🔒') + '</i><span><b>' + z.nama + '</b><small>' + z.syarat + '</small></span></div>'; }).join('') +
      kv('Program kemasyarakatan', '<span data-i18n-skip>' + k.program + '</span>') + kv('Debat dimenangi', '<span data-i18n-skip>' + k.menangDebat + '</span>');
    return h + '<section class="card pfk"><h2 class="card__title">🎓 ' + t(k.arasNama) + '</h2>' + (k.gantung ? '<p class="note">⛔ ' + t('Digantung daripada aktiviti kampus: ' + k.gantung + ' giliran lagi') + '</p>' : '') + '<div class="kps-m">' + meter(k.popular, 'Populariti kampus') + meter(k.disiplin, 'Mata disiplin', k.disiplin >= 40 ? 'is-merah' : '') + '</div>' +
      '<div class="kps-tab" role="tablist" aria-label="Kehidupan kampus">' + TAB.map(function (z) { return '<button type="button" role="tab" aria-selected="' + (tab === z[0]) + '" data-kps="tab:' + z[0] + '"><i aria-hidden="true">' + z[1] + '</i><span>' + z[2] + '</span></button>'; }).join('') + '</div>' + isi[tab] + '</section>';
  }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); } if (r.ok && W.MyPolitikUndo && W.MyPolitikUndo.rawak && r.jaya != null) { W.MyPolitikUndo.rawak(); } if (U().render) { U().render(); } }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kps]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-kps').split(':');
    if (a[0] === 'tab') { tab = a[1]; if (U().render) { U().render(); } } else if (a[0] === 'buat') { lapor(K.buat(a[1])); } else if (a[0] === 'persatuan') { lapor(K.naikPersatuan()); } else if (a[0] === 'belia') { lapor(K.jadiBelia()); } else if (a[0] === 'parti') { lapor(K.sertaiParti(a[1] || '')); } else if (a[0] === 'jawab') { lapor(K.jawab(Number(a[1]))); }
    else if (a[0] === 'tanding') { var r = K.tanding(Number(a[1])); lapor(r); if (r.ok) { if (r.jaya) { try { W.MyPolitikSFX.sorak(); } catch (e) { /* tiada bunyi */ } } await U().modal({ tajuk: r.jaya ? '🎉 Anda menang!' : '😔 Anda kalah', isi: '<p>' + t(esc(r.mesej)) + '</p>', butang: [{ label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }); } }
  });
  var st = D.createElement('style'); st.textContent = '.kps-e{border-color:#1f3a93;box-shadow:4px 4px 0 #1f3a93}.kps-m{display:grid;grid-template-columns:1fr 1fr;gap:12px}.is-merah u{background:#D0021B!important}.kps-tab{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin:10px 0}.kps-tab button{min-height:50px;padding:4px 2px;font:inherit;font-size:.74rem;font-weight:700;color:#111;background:#fff;border:2px solid #111;border-radius:10px;cursor:pointer}.kps-tab i{display:block;font-style:normal;font-size:1.1rem}.kps-tab [aria-selected=true]{background:#111;color:#FFE45C}' +
    '.kps-p{display:flex;flex-wrap:wrap;gap:7px}.kps-p .btn{background:#fff;color:#111}.kps-l{list-style:none;margin:4px 0 0;padding:0;display:grid;gap:5px}.kps-l li{display:flex;gap:10px;align-items:center;padding:7px 11px;border:2px solid #111;border-radius:10px;background:#f1f1f3;color:#111;font-weight:700;font-size:.9rem}.kps-l b{min-width:18px;text-align:center}.kps-l .is-siap{background:#dff3e4}.kps-l .is-kini{background:#FFE45C;box-shadow:3px 3px 0 #111}' +
    '.kps-t{display:flex;gap:10px;align-items:center;padding:7px 0;opacity:.65}.kps-t.is-ada{opacity:1}.kps-t i{font-style:normal;font-size:1.4rem}.kps-t b,.kps-t small{display:block}.kps-t small{font-size:.8rem}';
  D.head.appendChild(st); W.NusaKampusUI = { kad: kad };
})(window);
