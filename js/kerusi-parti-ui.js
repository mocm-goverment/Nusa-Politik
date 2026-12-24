/* ==========================================================================
   Nusa Politik — js/kerusi-parti-ui.js   (v14.89)
   Kad "🗳️ Kerusi Parti dalam gabungan" (tab Pemilihan): jumlah Parlimen / DUN, senarai ikut negeri (lipat), kerusi anda,
   rakan gabungan, dan Rundingan Kerusi Gabungan (Presiden / Timbalan Presiden).
   ========================================================================== */
(function (W) {
  'use strict';
  var KP = W.MyPolitikKerusiParti, S = W.MyPolitikSave;
  if (!KP || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  var dimuat = false, buka = {};   // kekalkan details terbuka merentas render
  function op(id) { return ' data-kpid="' + esc(id) + '"' + (buka[id] ? ' open' : ''); }

  function kad(p) {
    if (!p || p.tamat) { return ''; }
    var r = KP.ringkasan(p); if (!r || !r.gab) { return ''; }
    if (r.memuat) {
      if (!dimuat) { dimuat = true; KP.muat().then(function (d) { if (d && U().render) { U().render(); } }); }
      return '<details class="card kp-kad"><summary class="kp-sum">🗳️ Kerusi ' + esc(p.parti) + ' dalam ' + esc(r.gab) + '</summary><p class="note">Memuatkan data kerusi…</p></details>';
    }
    var R = KP.CONFIG.RUNDING, s = r.semak, rd = r.rundingan;
    var h = '<details class="card kp-kad"' + op('kad') + '><summary class="kp-sum">🗳️ Kerusi ' + esc(p.parti) + ' dalam ' + esc(r.gab) + ' (PRU ' + r.tahunPRU + ') · <b>' + r.parlimen + '</b> Parlimen</summary>' +
      '<div class="kv"><span>Parlimen ditandingi</span><b>' + r.parlimen + ' / ' + r.jumlahGab + '</b></div>' +
      '<div class="kv"><span>DUN di bawah kerusi Parlimen itu</span><b>' + r.dun + '</b></div>' +
      '<p class="note"><span>Rakan:</span> ' + r.rakan.map(function (x) { return '<span data-i18n-skip>' + esc(x.nama) + '</span> ' + x.bil; }).join(' · ') + (r.pindah ? ' · <b>' + (r.pindah > 0 ? '+' : '') + r.pindah + ' kerusi dirunding</b>' : '') + '</p>';
    h += '<p class="kp-h">Ikut negeri</p>' + r.negeri.map(function (v) {
      return '<details class="kp-ng' + (v.anda ? ' is-anda' : '') + '"' + op('ng:' + v.nama) + '><summary><span data-i18n-skip>' + esc(v.nama) + '</span>' + (v.anda ? ' · ⭐' : '') + ' <b>' + v.parlimen.length + ' Parlimen · ' + v.dun + ' DUN</b></summary><ul>' +
        v.parlimen.map(function (x) { return '<li' + (x.anda ? ' class="is-anda"' : '') + '><b data-i18n-skip>' + esc(x.kod + ' ' + x.nama) + '</b>' + (x.anda ? ' ⭐' : '') + (x.dun.length ? '<small data-i18n-skip>' + esc(x.dun.join(', ')) + '</small>' : '') + '</li>'; }).join('') + '</ul></details>';
    }).join('');
    if (!r.kerusiAndaDalam) { h += '<p class="note">Kerusi anda tiada dalam senarai pembahagian parti (dirunding kepada rakan). Pencalonan anda tidak terjejas.</p>'; }
    h += '<p class="kp-h">🤝 Rundingan kerusi ' + esc(r.gab) + '</p>';
    if (rd) {
      var o = R.pilihan[rd.pilihan] || {};
      h += '<div class="banner banner--gold"><strong>' + esc((o.ikon || '') + ' ' + (o.nama || rd.pilihan)) + '</strong><span>Rundingan selesai bagi PRU ini' + (rd.hubungan ? ' · hubungan gabungan ' + (rd.hubungan > 0 ? '+' : '') + rd.hubungan : '') + '.</span></div>';
    } else {
      h += '<p class="note">Presiden / Timbalan Presiden · ' + R.bulanAwal + ' hingga ' + R.bulanAkhir + ' bulan sebelum PRU · sekali setiap PRU · ' + R.ap + ' AP. Bahagian kerusi menentukan peluang menuntut PM / MB.</p><div class="kp-pil">' +
        Object.keys(R.pilihan).map(function (k) { var o = R.pilihan[k]; return '<button type="button" class="btn btn--ghost kp-btn" data-kp="' + k + '"' + (s.boleh ? '' : ' disabled') + '><b>' + o.ikon + ' ' + esc(o.nama) + '</b><small>' +
          (o.arah ? 'Kerusi parti ' + (o.arah > 0 ? '+' : '−') + Math.round(R.kadar * 100) + '% · ' : 'Tiada perubahan kerusi · ') + 'Hubungan gabungan ' + (o.hubungan > 0 ? '+' : o.hubungan < 0 ? '−' : '+') + Math.abs(o.hubungan) + '</small></button>'; }).join('') + '</div>' +
        (s.sebab ? '<p class="note">' + esc(s.sebab) + '</p>' : '');
    }
    h += '<p class="note">⚠️ Pembahagian ialah anggaran permainan daripada komposisi kaum setiap kerusi, bukan pembahagian sebenar. Sarawak: GPS / PH Sarawak.</p>';
    return h + '</details>';
  }

  W.document.addEventListener('toggle', function (ev) { var t = ev.target; if (t && t.getAttribute && t.getAttribute('data-kpid')) { buka[t.getAttribute('data-kpid')] = t.open; } }, true);
  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kp]') : null; if (!b || b.disabled) { return; }
    var r = KP.runding(b.getAttribute('data-kp'));
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.kp-kad{padding:10px 12px}.kp-sum{font-weight:800;cursor:pointer}.kp-h{font-weight:800;font-size:.85rem;margin:10px 0 4px}' +
    '.kp-ng{border-bottom:1px dashed var(--border,#bbb);padding:3px 0}.kp-ng summary{cursor:pointer;font-size:.85rem}.kp-ng summary b{float:right;font-weight:600}.kp-ng.is-anda>summary{background:rgba(245,180,0,.18)}' +
    '.kp-ng ul{margin:4px 0 6px;padding-left:16px;font-size:.8rem}.kp-ng li small{display:block;opacity:.75}.kp-ng li.is-anda{background:rgba(245,180,0,.18)}' +
    '.kp-pil{display:grid;gap:6px}.kp-btn{display:block;text-align:left;white-space:normal;height:auto;padding:6px 8px}.kp-btn small{display:block;font-weight:400;font-size:.74rem}';
  W.document.head.appendChild(st);
  W.MyPolitikKerusiPartiUI = { kad: kad };
})(window);
