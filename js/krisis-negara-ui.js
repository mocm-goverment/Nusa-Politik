/* ==========================================================================
   Nusa Politik — js/krisis-negara-ui.js   (v16.33)
   Krisis Negara: kad tab Tindakan (semua peranan) dan sub-tab 🚨 Krisis dalam Pejabat PM. Logik dalam js/krisis-negara.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var K = W.MyPolitikKrisisNegara, D = W.document; if (!K) { return; }
  var pilih = [];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function t(n) { return n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '0'; }
  function rm(n) { return n ? 'RM ' + n.toFixed(1) + ' bilion' : 'Percuma'; }
  var CSS = '.kn{display:grid;gap:10px}.kn-h{display:flex;gap:10px;align-items:center}.kn-h>i{font-style:normal;font-size:1.7rem;line-height:1}.kn-h b{display:block;font-size:1.02rem;line-height:1.25}.kn-h small{font-size:.8rem;color:var(--text-muted)}' +
    '.kn-f{display:flex;gap:4px}.kn-f span{flex:1;border:2px solid var(--border);border-radius:8px;font-size:.7rem;font-weight:800;text-align:center;padding:4px 2px;background:#fff;color:#777}.kn-f .d{background:#dff3e6;color:#111}.kn-f .x{background:#111;color:#ffe45c}' +
    '.kn-m{display:flex;justify-content:space-between;font-weight:700;font-size:.86rem}.kn-b{height:13px;border:2px solid var(--border);border-radius:7px;background:#e8e5da;overflow:hidden;margin-top:3px}.kn-b i{display:block;height:100%;background:#159a50}.kn-b .a1{background:#f2b705}.kn-b .a2{background:#ef7d00}.kn-b .a3{background:#d3122a}' +
    '.kn-o{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:2px solid var(--border);border-radius:11px;padding:9px 11px;background:#fff;color:#111;font:inherit;cursor:pointer;margin-top:7px}.kn-o:first-child{margin-top:0}.kn-o>i{font-style:normal;font-size:1.2rem}.kn-o>span{flex:1;min-width:0;line-height:1.3}.kn-o b{display:block;font-size:.88rem}.kn-o small{font-size:.77rem;color:#444;display:block}.kn-o em{font-style:normal;font-weight:800;font-size:.88rem;color:#0e7a3e;white-space:nowrap}.kn-o.on{background:#fff3b0;box-shadow:3px 3px 0 #111}.kn-o:disabled{opacity:.5;cursor:not-allowed}' +
    '.kn-g{display:flex;align-items:flex-end;gap:6px;height:64px}.kn-g i{flex:1;max-width:70px;border:2px solid var(--border);border-radius:6px 6px 0 0;background:#f2b705;color:#111;font-style:normal;font-size:.72rem;font-weight:800;text-align:center;min-height:18px}.kn-g i.j{background:#fff;border-style:dashed}.kn p{margin:0;font-size:.82rem}.kn h4{margin:4px 0 0;font-size:.95rem}.kn-gr{font-size:2rem;font-weight:800;line-height:1}';
  if (D && D.head && !D.getElementById('kn-css')) { var s = D.createElement('style'); s.id = 'kn-css'; s.textContent = CSS; D.head.appendChild(s); }

  function op(a, ikon, nama, ket, kesan, mati, on) { return '<button type="button" class="kn-o' + (on ? ' on' : '') + '" data-kn="' + a + '"' + (mati ? ' disabled' : '') + (on !== undefined ? ' aria-pressed="' + !!on + '"' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + esc(nama) + '</b>' + ket.map(function (x) { return '<small>' + esc(x) + '</small>'; }).join('') + '</span>' + (kesan ? '<em' + (/\+8$/.test(kesan) ? ' style="color:#c4161c"' : '') + '>' + esc(kesan) + '</em>' : '') + '</button>'; }
  function fasa(n) { return '<div class="kn-f">' + ['Amaran', 'Kabinet', 'Tindakan', 'Pulih'].map(function (x, i) { return '<span class="' + (i === n ? 'x' : i < n ? 'd' : '') + '">' + x + '</span>'; }).join('') + '</div>'; }
  function bar(a) { return '<div><div class="kn-m"><span>Tahap krisis: <span>' + a.label + '</span></span><span>' + a.tahap + ' / 100</span></div><div class="kn-b"><i class="a' + a.aras + '" style="width:' + a.tahap + '%"></i></div></div>'; }
  function kepala(a, kecil) { return '<div class="kn-h"><i aria-hidden="true">' + a.krisis.ikon + '</i><div><b>' + esc(a.krisis.nama) + '</b><small>' + kecil + (a.negeri ? ' · <span>' + esc(a.negeri) + '</span>' : '') + '</small></div></div>'; }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }

  function pm(r) {
    var a = r.aktif, C = K.CONFIG, h = '';
    if (r.pulih && !a) {
      var x = r.pulih; return fasa(3) + '<div class="kn-h"><span class="kn-gr">' + x.gred + '</span><div><b>✅ Krisis tamat</b><small>' + esc(x.krisis.nama) + '</small></div></div><div>' + kv('Tempoh', x.tempoh + ' bulan') + kv('Belanja', rm(x.belanja)) + kv('Tahap tertinggi', x.puncak) + kv('Populariti', t(x.pop)) + kv('Reputasi', t(x.rep)) + '</div><h4>Pilih pemulihan</h4><div>' +
        op('pulih:tebat', '🛡️', x.tebatNama, [rm(C.TEBAT.kos), 'Untuk krisis yang sama, 3 tahun'], 'Risiko −50%', !x.tebatBoleh) + op('pulih:baiki', '🏫', 'Baiki sekolah dan klinik', [rm(C.BAIKI.kos)], 'Populariti +3', !x.baikiBoleh) + op('pulih:tamat', '📁', 'Tutup kes', ['Percuma'], '') + '</div>';
    }
    if (!a) { return '<div class="kn-h"><i aria-hidden="true">🟢</i><div><b>Tiada krisis negara</b><small>Agensi akan memberi amaran awal jika ada risiko.</small></div></div>'; }
    if (a.fasa === 'amaran') {
      h = fasa(0) + kepala(a, 'Amaran awal') + '<p>“' + esc(a.krisis.amaran) + '”</p>' + kv('Jangkaan tahap', a.laporan && a.laporan.palsu ? 'Risiko rendah' : K.LABEL[a.jangkaAras]);
      if (a.arahan) { return h + '<p class="note">' + (a.arahan === 'sedia' ? 'Agensi sedang bersiap sedia. Tunggu bulan depan.' : 'Anda sedang memantau keadaan. Tunggu bulan depan.') + '</p>'; }
      return h + '<h4>Apa arahan anda?</h4><div>' + op('arah:sedia', '🚤', 'Bersedia awal', ['RM 0.2 bilion', '1 AP'], 'Tahap −15') + (a.laporan ? '' : op('arah:laporan', '📋', 'Minta laporan lanjut', ['1 AP', 'Tunjuk risiko sebenar'], '')) + op('arah:pantau', '👀', 'Pantau sahaja', ['Percuma'], '') + '</div>';
    }
    h = fasa(a.fasa === 'kabinet' ? 1 : 2) + kepala(a, '<span>Bulan</span> <span>' + a.bulanKe + '</span>') + bar(a);
    if (a.sej.length > 1 || a.sudahMesy) { h += '<div class="kn-g" role="img" aria-label="Tahap krisis setiap bulan">' + a.sej.slice(-5).map(function (n) { return '<i style="height:' + Math.max(28, n) + '%">' + n + '</i>'; }).join('') + '<i class="j" style="height:' + Math.max(28, a.jangka) + '%">' + a.jangka + '?</i></div><p class="note">Bar bergaris ialah jangkaan bulan depan.</p>'; }
    h += '<div>' + kv('Dana kecemasan', 'RM ' + r.dana.toFixed(1) + ' bilion') + '</div>';
    if (a.kejutan) { h += '<div class="banner banner--warn" role="alert"><strong>⚡ Kejutan: <span>' + esc(a.kejutan.nama) + '</span></strong><span>Tahap +12 jika diabaikan.</span></div><div>' + op('kejut:baiki', a.kejutan.ikon, 'Baiki segera', ['RM 0.3 bilion'], 'Tahap 0', !a.baikiBoleh) + op('kejut:negeri', '🏘️', 'Serah kepada kerajaan negeri', ['Hubungan negeri −5'], 'Tahap +8') + '</div>'; }
    if (a.sudahMesy) { return h + '<p class="note">✅ Kabinet sudah bermesyuarat bulan ini. Kesan dikira pada akhir bulan.</p>'; }
    pilih = pilih.filter(function (i) { return a.langkah.some(function (l) { return l.id === i && !l.sebab; }); });
    h += '<h4>🏛️ Mesyuarat Kabinet</h4>' + a.kat.kata.map(function (q) { return '<p><b>' + esc(q[0]) + ':</b> <span>“' + esc(q[1]) + '”</span></p>'; }).join('') + '<div class="kn-m"><span>Pilih dua langkah</span><span>' + pilih.length + ' / 2</span></div><div>' + a.langkah.map(function (l) {
      return op('langkah:' + l.id, l.ikon, l.nama, [rm(l.kos)].concat(l.pop ? ['Populariti ' + t(l.pop) + (l.id === 'media' ? ', kemudian −4' : '')] : [], l.sebab ? [l.sebab] : []), 'Tahap ' + t(-l.turun), !!l.sebab, pilih.indexOf(l.id) >= 0); }).join('') + '</div>' +
      '<button type="button" class="btn btn--primary btn--block" data-kn="mesy"' + (pilih.length === 2 ? '' : ' disabled') + '>Laksanakan (' + C.MESY_AP + ' AP)</button>';
    return h + '<p class="note">Langkah yang diulang kurang berkesan. Tahap naik setiap bulan, paling cepat dalam tiga bulan pertama.</p>';
  }
  function lain(r) {
    var a = r.aktif, h = kepala(a, '<span>Bulan</span> <span>' + a.bulanKe + '</span>') + bar(a);
    if (a.sudahWakil) { return h + '<p class="note">✅ Anda sudah bertindak bulan ini.</p>'; }
    var O = { menteri: [op('buat:cadang', '🗂️', 'Cadang langkah kepada PM', ['1 AP', '65% diterima'], 'Tadbir Urus +3')], mb: [op('buat:negeri', '🏠', 'Urus bantuan negeri', ['1 AP', 'RM 1,000'], 'Akar Umbi +3')], wakil: [op('buat:padang', '🤝', 'Turun padang', ['1 AP', 'RM 500'], 'Akar Umbi +3')],
      pembangkang: [op('buat:bantu', '🤝', 'Tawar kerjasama', ['1 AP'], 'Reputasi +2'), op('buat:kritik', '📣', 'Kritik kerajaan', ['1 AP', 'Persepsi Negatif +3'], 'Akar Umbi +3')] };
    return h + '<h4>' + { menteri: 'Peranan anda: Menteri', mb: 'Peranan anda: Ketua kerajaan negeri', wakil: 'Peranan anda: Wakil rakyat', pembangkang: 'Peranan anda: Pembangkang' }[a.peranan] + '</h4><div>' + (O[a.peranan] || []).join('') + '</div>';
  }
  /** Kad tab Tindakan: hanya apabila ada sesuatu untuk peranan pemain. */
  function kad(p) {
    try {
      if (!p || !p.krisisNegara || !(p.krisisNegara.aktif || p.krisisNegara.pulih)) { return ''; }
      var r = K.keadaan(p), a = r.aktif; if (!r.pulih && (!a || !a.peranan || (a.peranan !== 'pm' && a.fasa === 'amaran'))) { return ''; }
      var kt = r.pulih && !a ? 'Pilih pemulihan' : a.peranan !== 'pm' ? 'Lihat peranan anda' : a.fasa === 'amaran' ? 'Amaran awal' : a.kejutan ? 'Ada kejutan' : a.sudahMesy ? 'Kabinet sudah bermesyuarat' : 'Panggil Mesyuarat Kabinet';
      return '<section class="card isu-kad kn-kad" data-ss-t="' + esc((a || r.pulih).krisis.nama) + '" data-ss-k="' + kt + '"><p class="isu-label">🚨 Krisis Negara</p><div class="kn">' + (r.pm ? pm(r) : lain(r)) + '</div></section>';
    } catch (e) { return ''; }
  }
  /** Sub-tab Pejabat PM. */
  function pejabat(p) {
    var r = K.keadaan(p), h = '<div class="kn">' + pm(r) + '</div>', l = r.rekod.slice().reverse();
    if (!r.aktif) { h += kv('Dana kecemasan', 'RM ' + r.dana.toFixed(1) + ' bilion'); }
    if (l.length) { h += '<h3 class="mof-h">📚 Rekod krisis</h3><table class="mof-bj"><thead><tr><th>Krisis</th><th>Tahun</th><th>Tempoh</th><th>Gred</th></tr></thead><tbody>' + l.slice(0, 8).map(function (x) { var k = K.cari(x.id); return '<tr><td>' + k.ikon + ' <span>' + esc(k.nama) + '</span></td><td>' + x.tahun + '</td><td>' + x.tempoh + ' bulan</td><td><b>' + x.gred + '</b></td></tr>'; }).join('') + '</tbody></table>'; }
    return h + '<p class="note">Dana kecemasan ditetapkan semula kepada RM 3.0 bilion setiap Januari. Semua krisis dan angka ialah rekaan permainan.</p>';
  }
  function bil(p) { var r = K.keadaan(p), a = r.aktif; return r.pulih || (a && (a.fasa === 'amaran' ? !a.arahan : !a.sudahMesy || a.kejutan)) ? 1 : 0; }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-kn]') : null; if (!b || b.disabled) { return; }
    var x = b.getAttribute('data-kn').split(':'), r = null;
    if (x[0] === 'langkah') { var i = pilih.indexOf(x[1]); if (i >= 0) { pilih.splice(i, 1); } else { pilih.push(x[1]); if (pilih.length > 2) { pilih.shift(); } } }
    else if (x[0] === 'arah') { r = K.arahan(x[1]); } else if (x[0] === 'mesy') { r = K.mesyuarat(pilih); if (r.ok) { pilih = []; } } else if (x[0] === 'kejut') { r = K.jawabKejutan(x[1]); }
    else if (x[0] === 'buat') { r = K.bertindak(x[1]); } else if (x[0] === 'pulih') { r = K.pulihkan(x[1]); }
    if (r && U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  W.NusaKrisisNegaraUI = { kad: kad, pejabat: pejabat, bil: bil };
})(window);
