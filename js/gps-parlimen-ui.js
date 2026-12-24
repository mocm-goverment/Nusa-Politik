/* ==========================================================================
   Nusa Politik — js/gps-parlimen-ui.js   (v16.34)
   Kad "GPS di Parlimen" (Tindakan › Kerajaan) dan undi Majlis Tertinggi GPS (atas tab Tindakan). Logik: js/gps-parlimen.js. Gaya .kn-*: js/krisis-negara-ui.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var G = W.MyPolitikGPSParlimen, D = W.document, tab = ''; if (!G) { return; }
  var WARNA = { PBB: '#c8102e', SUPP: '#f2b705', PRS: '#1f3c8f', PDP: '#159a50' }, NAMA = { PBB: 'PBB', SUPP: 'SUPP', PRS: 'PRS', PDP: 'PDP' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function pc(x) { return Math.round(x * 100) + '%'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function op(a, ikon, nama, ket, kesan, mati, on) { return '<button type="button" class="kn-o' + (on ? ' on' : '') + '" data-gp="' + a + '"' + (mati ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b>' + ket.map(function (x) { return '<small>' + x + '</small>'; }).join('') + '</span>' + (kesan ? '<em>' + kesan + '</em>' : '') + '</button>'; }
  function bar(l, n) { return '<div><div class="kn-m"><span>' + l + '</span><span>' + n + ' / 100</span></div><div class="kn-b"><i class="a1" style="width:' + n + '%"></i></div></div>'; }
  var CSS = '.gp-k{display:grid;grid-template-columns:repeat(16,1fr);gap:3px}.gp-k i{aspect-ratio:1;border:1.5px solid var(--border);border-radius:4px}.gp-l{display:flex;flex-wrap:wrap;gap:4px 13px;font-size:.8rem;font-weight:700}.gp-l i{display:inline-block;width:12px;height:12px;border:1.5px solid var(--border);border-radius:3px;margin-right:5px;vertical-align:-1px}.gp-u{margin:0;padding:0;list-style:none;font-size:.84rem}.gp-u li{padding:3px 0}';
  if (D && D.head && !D.getElementById('gp-css')) { var s = D.createElement('style'); s.id = 'gp-css'; s.textContent = CSS; D.head.appendChild(s); }
  function petak(o) { return '<div class="gp-k" aria-hidden="true">' + G.PARTI.map(function (k) { return new Array(o[k] + 1).join('<i style="background:' + WARNA[k] + '"></i>'); }).join('') + '</div>' + legenda(o); }
  function legenda(o) { return '<div class="gp-l">' + G.PARTI.map(function (k) { return '<span data-i18n-skip><i style="background:' + WARNA[k] + '"></i>' + NAMA[k] + ' ' + o[k] + '</span>'; }).join('') + '</div>'; }

  function kuota(p, k) {
    var r = k.runding, h = '<p>31 kerusi Parlimen Sarawak dibahagi empat parti GPS.</p>' + petak(k.kuota); if (!r) { return h; }
    if (r.kerusi) { h += '<div>' + kv('Kerusi Parlimen anda', '<span data-i18n-skip>' + esc(r.kerusi.nama) + '</span>') + kv('Kuota', r.dalam ? '✅ Boleh bertanding' : '⛔ <span>Milik</span> <span data-i18n-skip>' + r.kerusi.pemilik + '</span>') + '</div>'; }
    if (r.sudah) { return h + '<p class="note">Rundingan untuk PRU ini sudah selesai.</p>'; }
    if (!r.boleh) { return h + '<p class="note">' + (r.pru ? 'Rundingan dibuka 12 bulan sebelum PRU.' : 'Rundingan dibuka selepas PRN Sarawak.') + '</p>'; }
    return h + '<h4>Rundingan kuota</h4><p class="note">3 AP. Sekali sahaja setiap PRU.</p><div>' + op('runding:kekal', '✋', 'Kekalkan kuota', ['Hubungan GPS tidak berubah'], 'Pasti') + op('runding:tuntut', '📈', r.dalam ? 'Tuntut satu kerusi lagi' : 'Tuntut kerusi ini', ['Gagal: Hubungan −8'], pc(G.peluangRunding(p, 'tuntut'))) + (r.dalam ? '' : op('runding:tukar', '🔁', 'Tukar kerusi', ['Gagal: Hubungan −8'], pc(G.peluangRunding(p, 'tukar')))) + '</div>';
  }
  function blok(p, k) {
    var C = G.CONFIG, h = '<div class="kn-m"><span>Blok GPS</span><span>' + k.blok.jumlah + ' / 222</span></div>' + legenda(k.blok.parti) + bar('Hubungan dengan PM', k.hub) + bar('Kuasa tawar-menawar', k.kuasa) + '<h4>📜 Tuntutan Sarawak</h4>';
    if (!k.mp) { return h + '<p class="note">Menang kerusi Parlimen untuk mendesak tuntutan ini.</p>' + k.tuntutan.map(function (t) { return kv(t.ikon + ' <span>' + t.nama + '</span>', t.maju + ' / 3'); }).join(''); }
    h += k.tuntutBoleh ? '' : '<p class="note">✅ Anda sudah bertindak bulan ini.</p>';
    return h + k.tuntutan.map(function (t) { return '<div>' + kv(t.ikon + ' <span>' + t.nama + '</span>', t.siap ? '✅ Siap' : t.maju + ' / 3') + (t.siap || !k.tuntutBoleh ? '' : '<div class="md-sel" style="margin-top:6px"><button type="button" class="btn btn--sm btn--primary" data-gp="desak:' + t.id + '">Desak di Parlimen (' + C.DESAK.ap + ' AP)</button> <button type="button" class="btn btn--sm" data-gp="jumpa:' + t.id + '">Jumpa PM (' + C.JUMPA.ap + ' AP)</button></div>') + '</div>'; }).join('') +
      (k.tuntutBoleh ? '<p class="note"><span>Desak: peluang ' + pc(k.peluang.desak) + ', Hubungan dengan PM −4.</span> <span>Jumpa: peluang ' + pc(k.peluang.jumpa) + ', RM 1,000.</span></p>' : '');
  }
  function jawatan(p, k) {
    var j = k.jawatan, M = G.CONFIG.MOHON, h = '<div>' + kv('Menteri GPS', '5') + kv('Timbalan Menteri GPS', '6') + kv('Bahagian parti <span data-i18n-skip>' + p.parti + '</span>', '<span>Menteri</span> <span>' + j.menteri + '</span> · <span>Timbalan Menteri</span> <span>' + j.tm + '</span>') + '</div>';
    if (j.pegang) { return h + kv('Jawatan anda', esc(j.pegang)); }
    function c(y, t) { return '<li>' + (y ? '✅' : '❌') + ' <span>' + t + '</span></li>'; }
    h += '<div class="kn-m"><span>Peluang anda</span><span>' + pc(j.peluang) + '</span></div><ul class="gp-u">' + c(j.mp, 'Ahli Parlimen') + c(j.reputasi, 'Reputasi 60 ke atas (+10%)') + c(j.naib, 'Naib Presiden ke atas (+15%)') + c(j.sokong, 'Sokongan Presiden parti (+15%)') + c(j.lobi, 'Lobi Pengerusi GPS (+10%)') + '</ul>';
    if (!j.mp) { return h + '<p class="note">Menang kerusi Parlimen dahulu.</p>'; } if (j.tunggu) { return h + '<p class="note">Boleh memohon semula dalam ' + j.tunggu + ' bulan.</p>'; }
    return h + '<div>' + (j.sokong ? '' : op('urus:sokong', '👔', 'Minta sokongan Presiden parti', [M.sokongAP + ' AP'], '+15%')) + (j.lobi ? '' : op('urus:lobi', '🤝', 'Lobi Pengerusi GPS', [M.lobiAP + ' AP', 'RM 1,500'], '+10%')) + '</div><button type="button" class="btn btn--primary btn--block" data-gp="urus:mohon"' + (j.boleh ? '' : ' disabled') + '>' + (j.tahap === 'MENTERI_PENUH' ? 'Mohon jawatan Menteri' : 'Mohon jawatan Timbalan Menteri') + '</button>' + (j.tpm ? '<div>' + op('urus:tpm', '👑', 'Mohon jawatan Timbalan PM', j.tpm.layak ? ['300 IP', 'RM 20,000'] : ['Perlu Naib Presiden Kanan atau lebih.'], pc(j.tpm.peluang), !j.boleh || !j.tpm.layak) + '</div>' : '');
  }
  function kad(p) {
    try {
      var k = G.keadaan(p); if (!k) { return ''; } var T = { kuota: '🪑 Kuota', blok: '🏛️ Blok', jawatan: '🗂️ Jawatan' }, t = T[tab] ? tab : k.mp ? 'blok' : 'kuota';
      return '<section class="card gp-kad" data-jenama-skip><h2 class="card__title" style="margin:0 0 8px">🏛️ GPS di Parlimen</h2><div class="tn-seg" role="tablist">' + Object.keys(T).map(function (i) { return '<button type="button" role="tab" class="tn-seg__b' + (i === t ? ' is-on' : '') + '" aria-selected="' + (i === t) + '" data-gp="tab:' + i + '">' + T[i] + (i === 'kuota' && k.runding && k.runding.boleh ? '<i>1</i>' : '') + '</button>'; }).join('') + '</div><div class="kn" style="margin-top:10px">' + (t === 'kuota' ? kuota(p, k) : t === 'blok' ? blok(p, k) : jawatan(p, k)) + '</div></section>';
    } catch (e) { return ''; }
  }
  function segera(p) {
    try {
      var m = G.gps(p) && G.majlis(p); if (!m) { return ''; }
      return '<section class="card isu-kad gp-undi" data-jenama-skip><p class="isu-label">🤝 Majlis Tertinggi GPS</p><div class="kn"><h2 class="card__title" style="margin:0">PM bergantung pada GPS</h2><p>“Kita kekal menyokong, atau tuntut lebih dahulu?”</p><div class="kn-m"><span>Undi ikut kerusi Parlimen</span><span><span>Perlu</span> <span>' + m.perlu + ' / ' + m.blok.jumlah + '</span></span></div>' + legenda(m.blok.parti) +
        '<h4>Pujuk rakan (1 AP)</h4><div class="md-sel">' + G.PARTI.filter(function (x) { return x !== p.parti; }).map(function (x) { return '<button type="button" class="btn btn--sm" data-gp="pujuk:' + x + '"' + (m.pujuk[x] ? ' disabled' : '') + '>' + (m.pujuk[x] ? '✅ ' : '') + '<span data-i18n-skip>' + x + '</span></button>'; }).join(' ') + '</div><h4>Pendirian anda</h4><div>' +
        op('undi:kekal', '🟢', 'Kekal menyokong PM', ['Hubungan dengan PM +6'], 'Pasti') + op('undi:syarat', '📜', 'Sokong dengan syarat', ['Satu tuntutan Sarawak maju'], pc(m.peluang.syarat)) + op('undi:tarik', '🔴', 'Ancam tarik sokongan', ['Berjaya: tiga tuntutan maju', 'Gagal: Reputasi −2'], pc(m.peluang.tarik)) + '</div></div></section>';
    } catch (e) { return ''; }
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-gp]') : null; if (!b || b.disabled) { return; } var x = b.getAttribute('data-gp').split(':'), r = null;
    if (x[0] === 'tab') { tab = x[1]; } else if (x[0] === 'runding') { r = G.runding(x[1]); } else if (x[0] === 'desak' || x[0] === 'jumpa') { r = G.tuntut(x[1], x[0]); } else if (x[0] === 'urus') { r = G.urus(x[1]); } else if (x[0] === 'pujuk') { r = G.pujuk(x[1]); } else if (x[0] === 'undi') { r = G.undi(x[1]); }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } if (U().render) { U().render(); }
  });
  W.NusaGPSParlimenUI = { kad: kad, segera: segera };
})(window);
