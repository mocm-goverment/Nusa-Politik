/* ==========================================================================
   Nusa Politik — js/keluarga-pilihan-ui.js   (v16.29)
   Kad "Pilihan keluarga" dan "Cadangkan anak" dalam Profil › Keluarga (js/keluarga-pilihan.js).
   ========================================================================== */
(function (W) {
  'use strict';
  var M = W.MyPolitikKeluargaPilihan, K = W.MyPolitikKeluarga, S = W.MyPolitikSave, D = W.document, buka = {}; if (!M || !K || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function nm(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function det(id, tajuk, isi) { return '<details class="kp2" data-kp2="' + id + '"' + (buka[id] ? ' open' : '') + '><summary>' + tajuk + '</summary>' + isi + '</details>'; }
  var RC = [['', '🍃 Semula jadi', 35], ['cuba', '👶 Mahu anak', 70], ['tangguh', '⏸️ Tangguh', 0]];
  function kad(p) {
    if (!p || p.tamat) { return ''; } var k = K.getK(p), h = '<section class="card kp2-kad"><h2 class="card__title" style="margin:0 0 4px">✏️ Pilihan keluarga</h2>', C = M.CONFIG.CADANG;
    if (k.pasangan) { h += '<p class="kp2-l">Perancangan anak</p><div class="pc-cip" role="group">' + RC.map(function (r) { var on = (k.rancang || '') === r[0]; return '<button type="button" class="pc-c' + (on ? ' is-on' : '') + '" aria-pressed="' + on + '" data-kp="rancang:' + r[0] + '"><span>' + r[1] + '</span> · ' + r[2] + '%</button>'; }).join('') + '</div><p class="note">Peluang mendapat anak setiap Januari.</p>'; }
    h += det('nama', 'Nama bapa, ibu dan adik-beradik', '<p class="note">Setiap nama boleh ditetapkan sekali.</p>' + M.orang(p).map(function (o) { return '<div class="prkl-act"><div><b><span>' + o.label + '</span> · ' + nm(o.nama) + '</b></div>' + (o.sebab ? '<small>✓</small>' : '<button type="button" class="btn btn--sm" data-kp="nama:' + o.id + '">✏️ Nama</button>') + '</div>'; }).join('') +
      (M.semakBil(p) ? '' : '<p class="kp2-l"><span>Bilangan adik-beradik</span> <small>(sekali sahaja)</small></p><div class="pc-cip" role="group">' + [0, 1, 2, 3, 4, 5, 6].map(function (n) { var on = (k.saudara || []).length === n; return '<button type="button" class="pc-c' + (on ? ' is-on' : '') + '" aria-pressed="' + on + '" data-kp="bil:' + n + '">' + n + '</button>'; }).join('') + '</div>'));
    if (M.presiden(p) && k.anak.some(function (a) { return K.umurAnak(p, a) >= 18; })) {
      h += det('cadang', '👪 Cadangkan anak untuk jawatan', '<p class="note"><span>Sebagai Presiden, anda boleh mencadangkan seorang anak setahun.</span> <span>' + C.ap + ' AP, ' + C.ip + ' IP. Jika berjaya: Reputasi ' + C.rep + '.</span></p>' + k.anak.filter(function (a) { return K.umurAnak(p, a) >= 18; }).map(function (a) {
        return '<p class="kp2-l">' + nm(K.namaDiri(a.nama)) + ' · <span>Kesediaan ' + K.kesediaan(p, a) + '</span>' + (a.lantik ? ' · <span>' + esc(a.lantik.nama) + '</span>' : '') + '</p>' + (a.lantik ? '' : M.jawatanUntuk(p, a).map(function (j) { return '<div class="prkl-act"><div><b>' + j.ikon + ' <span>' + esc(j.nama) + '</span></b><small>' + esc(j.sebab || 'Peluang ' + j.peluang + '%') + '</small></div><button type="button" class="btn btn--sm' + (j.sebab ? '' : ' btn--gold') + '" data-kp="cadang:' + a.id + ':' + j.kod + '"' + (j.sebab ? ' disabled' : '') + '>Cadangkan</button></div>'; }).join('')); }).join(''));
    }
    return h + '</section>';
  }
  D.addEventListener('toggle', function (ev) { var d = ev.target; if (d && d.hasAttribute && d.hasAttribute('data-kp2')) { buka[d.getAttribute('data-kp2')] = d.open; } }, true);
  D.addEventListener('click', async function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-kp]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-kp').split(':'), r = null, U = W.NusaUI || {}, p = S.loadPlayer();
    if (a[0] === 'rancang') { r = M.setRancang(a[1]); }
    else if (a[0] === 'bil') { if (U.modal && !(await U.modal({ tajuk: 'Tetapkan bilangan adik-beradik?', isi: '<p>Pilihan ini hanya boleh dibuat sekali.</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Tetapkan', nilai: true, kelas: 'btn--gold' }] }))) { return; } r = M.setBilangan(Number(a[1])); }
    else if (a[0] === 'cadang') { r = M.cadang(a[1], a[2]); }
    else if (a[0] === 'nama') {
      var o = M.orang(p).filter(function (x) { return x.id === a[1]; })[0], v = o && W.MyPolitikKeluargaUI.mintaNama ? await W.MyPolitikKeluargaUI.mintaNama('✏️ Nama ' + o.label.toLowerCase(), a[1] === 'ayah' || a[1] === 'ibu' ? 'Nama penuh (sekali sahaja)' : 'Nama pertama (sekali sahaja)', a[1] === 'ayah' || a[1] === 'ibu' ? o.nama : K.namaDiri(o.nama), null) : null; if (v === null) { return; } r = M.namakan(a[1], v);
    }
    if (r && U.toast) { U.toast(r.ok ? r.mesej : r.ralat, r.ok && r.lulus !== false ? 'ok' : 'ralat'); } if (U.render) { U.render(); }
  });
  W.NusaKeluargaPilihanUI = { kad: kad };
})(window);
