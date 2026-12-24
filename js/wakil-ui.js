/* ==========================================================================
   Nusa Politik — js/wakil-ui.js   (v16.09)
   Kerusi menteri dan 222 Ahli Parlimen (maklum balas baris 95, mockup v16-kerusi-menteri dipersetujui).
     - kabinet(p): isi kad Jemaah Menteri: Senarai / Peta kerusi / 222 kerusi.
     - buka(): tetingkap Peta + 222 kerusi untuk semua pemain (kad Kerusi Parlimen).
   Logik: js/wakil.js. Bentuk kawasan: data/parlimen.json, dimuat hanya apabila peta dibuka.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikWakil, S = W.MyPolitikSave, K = W.MyPolitikKerusiParti; if (!M || !S || !K) { return; }
  var WJ = { anda: '#C8102E', rakan: '#E0A100', borneo: '#2A4FC0' }, LJ = { anda: 'Parti anda', rakan: 'Rakan gabungan', borneo: 'Sabah/Sarawak', teknokrat: 'Senator' };
  var IKON = { 'Perdana Menteri': '👑', 'Timbalan Perdana Menteri': '🤝', 'Menteri Kewangan': '💰', 'Menteri Dalam Negeri': '🛡️', 'Menteri Pertahanan': '🎖️', 'Menteri Pendidikan': '🎓', 'Menteri Kesihatan': '🏥', 'Menteri Luar Negeri': '🌐', 'Menteri Ekonomi': '📈', 'Menteri Kerja Raya': '🏗️' };
  var LANGKAH = 25, st = { jm: { tab: 's', semua: false }, sm: { tab: 'a' } }, geo = null, gagal = false, tunggu = false;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sk(t) { return '<span data-i18n-skip data-jenama-skip>' + esc(t) + '</span>'; }
  function fmt(n) { return Math.round(n).toLocaleString('en'); }
  function warna(kod, p) { return W.NusaDewan_UI && W.NusaDewan_UI.warna ? W.NusaDewan_UI.warna(kod, p) : '#777'; }
  function tempat(z) { return '<b data-i18n-skip data-jenama-skip>' + esc(z.kod + ' ' + z.nama) + '</b>, ' + sk(z.negeri); }
  function angka(z) { return z.pct == null ? '' : '<span>Undi</span> ' + sk(z.pct + '%') + ' · <span>majoriti</span> ' + sk(fmt(z.maj)); }
  function label(z, p) { return z.blok === 'RAKAN' || z.blok === 'LAIN' ? '<span>' + esc(z.blokNama) + '</span>' : sk(z.blokNama); }
  function jwt(j) { return '<span>' + esc(j.t ? j.portfolio.replace(/^Menteri/, 'Timbalan Menteri') : j.portfolio) + '</span>'; }
  function data() {                                                                 // demografi (kecil, dikongsi dengan kad kerusi parti)
    if (K.dataSegera()) { return true; }
    if (!tunggu) { tunggu = true; K.muat().then(function (d) { tunggu = false; if (d) { segar(); } }); } return false;
  }
  function muatPeta() { if (geo || gagal === 'muat') { return; } gagal = 'muat'; W.fetch('data/parlimen.json').then(function (r) { if (!r.ok) { throw new Error('peta'); } return r.json(); }).then(function (j) { geo = j.fitur; gagal = false; segar(); }).catch(function () { gagal = true; segar(); }); }

  function seg(m, T) { return '<div class="tn-seg wk-seg" role="group" aria-label="Paparan kerusi">' + T.map(function (t) { return '<button type="button" class="tn-seg__b' + (st[m].tab === t[0] ? ' is-on' : '') + '" aria-pressed="' + (st[m].tab === t[0]) + '" data-wk="tab:' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>'; }
  function orang(o, w) {                                                          // satu menteri atau timbalan: nama, parti, kerusi
    var z = o.kod ? w.kerusi.filter(function (x) { return x.kod === o.kod; })[0] : null, jenis = o.papar || o.jenis;
    var h = (o.anda ? '<b class="wk-nm">Anda</b>' : '<b class="wk-nm" data-i18n-skip data-jenama-skip>' + esc(o.nama) + '</b>') + ' ' + (o.kod === undefined ? tagAsal(o.jenis) : '<span class="jm-tag jm-tag--' + jenis + '">' + esc(z ? LJ[jenis] : LJ.teknokrat) + '</span>') + (o.jp ? '<small class="jm-jp">' + esc(o.jp) + '</small>' : '');
    if (o.kod === undefined) { return h; }
    return h + (z ? '<button type="button" class="wk-ke" data-wk="ke:' + z.kod + '"><span aria-hidden="true">📍</span> <span>' + tempat(z) + (o.t ? '' : '<br>' + angka(z)) + '</span></button>' : '<small class="wk-sn">🏛️ <span>Senator Dewan Negara, tiada kerusi Parlimen</span></small>');
  }
  function tagAsal(j) { return W.MyPolitikJemaahUI.tag(j); }
  function senarai(p, w) {
    var J = W.MyPolitikJemaah, l = J.senarai(p), kab = w && w.kabinet, U = J.CONFIG.UTAMA, cari = {}; if (kab) { kab.forEach(function (o) { cari[o.portfolio + (o.t ? '|t' : '')] = o; }); }
    var ut = function (r) { return r.anda || r.andaT || /Perdana Menteri$/.test(r.portfolio) || U.indexOf(r.portfolio) >= 0; }, papar = st.jm.semua ? l : l.filter(ut);
    return '<div class="wk-jm">' + papar.map(function (r) {
      var a = cari[r.portfolio] || { portfolio: r.portfolio, nama: r.menteri, jenis: r.jenis, jp: r.jawatanParti, anda: r.anda }, t = r.timbalan === undefined ? null : cari[r.portfolio + '|t'] || { nama: r.timbalan, jenis: r.jenisT, anda: r.andaT, t: true };
      return '<div class="wk-b' + (r.anda || r.andaT ? ' is-anda' : '') + '"><i aria-hidden="true">' + (IKON[r.portfolio] || '🏛️') + '</i><div><span class="wk-p">' + esc(r.portfolio) + '</span>' + orang(a, w) + (t ? '<div class="wk-t"><span class="wk-p">Timbalan</span>' + orang(t, w) + '</div>' : '') + '</div></div>';
    }).join('') + '</div><button type="button" class="btn btn--sm btn--block" data-wk="semua">' + (st.jm.semua ? 'Tunjuk portfolio utama sahaja' : 'Senarai penuh (' + l.length + ' jawatan)') + '</button>';
  }
  function warnaKerusi(z, p, w, m) {
    if (m !== 'jm' || !w.kabinet) { return warna(z.blok, p); }
    var j = z.jawatan.filter(function (x) { return !x.t; })[0]; return j ? WJ[j.papar] || WJ.anda : w.kj.indexOf(z.blok) >= 0 ? '#F4E7B8' : '#DFE1E6';
  }
  function kotak(z, p) {
    if (!z) { return '<p>Ketik satu kerusi pada peta untuk melihat Ahli Parlimennya.</p>'; }
    return '<b data-i18n-skip data-jenama-skip>' + esc(z.kod + ' ' + z.nama) + '</b> · ' + sk(z.negeri) + '<p>' + (z.anda ? '<b>Anda</b>' : '<b data-i18n-skip data-jenama-skip>' + esc(z.mp) + '</b>') + ' · ' + label(z, p) + '</p>' + (z.jawatan.length ? '<p>🏛️ ' + z.jawatan.map(jwt).join(' · ') + '</p>' : '') + '<p class="wk-kc">' + angka(z) + '</p>';
  }
  function peta(p, w, m) {
    if (!geo) { if (gagal === true) { return '<p class="note">Peta tidak dapat dimuat. Semak sambungan internet.</p><button type="button" class="btn btn--sm" data-wk="cuba">Cuba lagi</button>'; } muatPeta(); return '<p class="note">Memuat peta…</p>'; }
    var ix = {}, s = st[m], jm = m === 'jm' && w.kabinet; w.kerusi.forEach(function (z) { ix[z.kod] = z; }); if (!s.kod && w.anda) { s.kod = w.anda; }
    function satu(F, nama, kelas) {
      var q = F.reduce(function (a, f) { return [Math.min(a[0], f.bbox[0]), Math.min(a[1], f.bbox[1]), Math.max(a[2], f.bbox[2]), Math.max(a[3], f.bbox[3])]; }, [1e9, 1e9, -1e9, -1e9]), g = (q[2] - q[0]) * 0.02;
      var ment = function (f) { return jm && ix[f.id].jawatan.some(function (j) { return !j.t; }) ? 1 : 0; }, ini = function (f) { return f.id === s.kod ? 2 : 0; };
      return '<svg class="' + kelas + '" viewBox="' + [q[0] - g, q[1] - g, q[2] - q[0] + 2 * g, q[3] - q[1] + 2 * g].join(' ') + '" role="img" aria-label="' + nama + '">' + F.slice().sort(function (a, b) { return ment(a) + ini(a) - ment(b) - ini(b); }).map(function (f) { return '<path d="' + f.d + '" fill="' + warnaKerusi(ix[f.id], p, w, m) + '" class="' + (ini(f) ? 'is-ini' : ment(f) ? 'is-mn' : '') + '" data-wk="kod:' + f.id + '"/>'; }).join('') + '</svg>';
    }
    var bo = function (f) { return /^(12|13|15)$/.test(String(f.negeri)); }, bil = {}; w.kerusi.forEach(function (z) { bil[z.blok] = (bil[z.blok] || 0) + 1; });
    var lg = jm ? ['anda', 'rakan', 'borneo'].map(function (j) { return '<span><i style="background:' + WJ[j] + '"></i><span>Menteri: ' + LJ[j] + '</span></span>'; }).join('') + '<span><i style="background:#F4E7B8"></i><span>Kerusi kerajaan lain</span></span><span><i style="background:#DFE1E6"></i><span>Pembangkang</span></span>'
      : ['PARTI', 'RAKAN', 'LAIN', 'PH', 'PN'].filter(function (k) { return bil[k]; }).map(function (k) { return '<span><i style="background:' + warna(k, p) + '"></i>' + label({ blok: k, blokNama: M.namaBlok(p, k) }, p) + ' ' + sk(bil[k]) + '</span>'; }).join('');
    return '<div class="wk-kt" role="status">' + kotak(ix[s.kod], p) + '</div>' + satu(geo.filter(function (f) { return !bo(f); }), 'Peta kerusi Semenanjung', 'wk-sem') + satu(geo.filter(bo), 'Peta kerusi Sabah dan Sarawak', 'wk-bor') + '<div class="wk-lg">' + lg + '</div><p class="note">Kerusi bandar kecil pada peta: cari namanya dalam 222 kerusi.</p>';
  }
  function tapis(w, m) { var s = st[m], c = String(s.cari || '').trim().toLowerCase(); return w.kerusi.filter(function (z) { return (!s.ng || z.ng === s.ng) && (!s.blok || (s.blok === 'MN' ? z.jawatan.length : z.blok === s.blok)) && (!c || (z.kod + ' ' + z.nama + ' ' + z.mp).toLowerCase().indexOf(c) >= 0); }); }
  function jadual(p, w, m) {
    var l = tapis(w, m), n = st[m].had || LANGKAH;
    return '<p class="note" role="status">' + l.length + ' kerusi</p>' + (l.length ? '' : '<p>Tiada kerusi yang sepadan.</p>') + '<ul class="wk-l">' + l.slice(0, n).map(function (z) {
      return '<li' + (z.anda ? ' class="is-anda"' : '') + '><button type="button" data-wk="ke:' + z.kod + '"><span><b data-i18n-skip data-jenama-skip>' + esc(z.kod + ' ' + z.nama) + '</b><br>' + (z.anda ? '<b>Anda</b>' : sk(z.mp)) + (z.jawatan.length ? '<br><b>🏛️ ' + z.jawatan.map(jwt).join(' · ') + '</b>' : '') + '</span><span><i style="background:' + warna(z.blok, p) + '"></i>' + label(z, p) + (z.pct == null ? '' : '<br>' + sk(z.pct + '%')) + '</span></button></li>';
    }).join('') + '</ul>' + (l.length > n ? '<button type="button" class="btn btn--sm btn--block" data-wk="lagi">Tunjuk lagi</button>' : '');
  }
  function semuaK(p, w, m) {
    var s = st[m], ng = {}, bl = {}; w.kerusi.forEach(function (z) { ng[z.ng] = z.negeri; bl[z.blok] = z.blokNama; });
    return '<div class="wk-cr"><input type="search" data-wk-cari aria-label="Cari kerusi atau nama" placeholder="Cari kerusi atau nama" value="' + esc(s.cari || '') + '"><select data-wk-ng aria-label="Negeri"><option value="">Semua negeri</option>' + Object.keys(ng).sort(function (a, b) { return ng[a] < ng[b] ? -1 : 1; }).map(function (k) { return '<option value="' + k + '"' + (s.ng === k ? ' selected' : '') + ' data-i18n-skip>' + esc(ng[k]) + '</option>'; }).join('') + '</select>' +
      '<select data-wk-blok aria-label="Parti"><option value="">Semua parti</option>' + (w.kabinet ? '<option value="MN"' + (s.blok === 'MN' ? ' selected' : '') + '>Kabinet sahaja</option>' : '') + ['PARTI', 'RAKAN', 'LAIN', 'PH', 'PN'].filter(function (k) { return bl[k]; }).map(function (k) { return '<option value="' + k + '"' + (s.blok === k ? ' selected' : '') + '>' + esc(bl[k]) + '</option>'; }).join('') + '</select></div><div data-wk-jadual>' + jadual(p, w, m) + '</div>';
  }
  function isi(p, m) {
    var t = st[m].tab, ada = data(), w = ada ? M.wakil(p) : null, T = [['p', '🗺️ Peta kerusi'], ['a', '222 kerusi']], h; if (m === 'jm') { T.unshift(['s', 'Senarai']); }
    if (m === 'jm' && !(w && w.kabinet) && ada) { st.jm.tab = 's'; return senarai(p, null); }                // tiada data kerusi yang sepadan: senarai biasa
    if (t === 's') { h = senarai(p, w); } else if (!w) { h = '<p class="note">' + (ada ? 'Belum ada keputusan PRU untuk dipaparkan.' : 'Memuat data kerusi…') + '</p>'; } else { h = t === 'p' ? peta(p, w, m) : semuaK(p, w, m); }
    return seg(m, T) + h + '<p class="note wk-nota">Ahli Parlimen lain ialah watak rekaan. Pemenang setiap kerusi ialah anggaran yang sama jumlahnya dengan carta Dewan.</p>';
  }
  function kabinet(p) { try { return '<div class="wk" data-wk-kad="jm">' + isi(p, 'jm') + '</div>'; } catch (e) { return ''; } }
  function segar(m) { var p = S.loadPlayer(); if (!p) { return; } Array.prototype.forEach.call(D.querySelectorAll('[data-wk-kad]'), function (x) { var n = x.getAttribute('data-wk-kad'); if (!m || m === n) { x.innerHTML = isi(p, n); } }); }
  function buka() { var p = S.loadPlayer(), U = W.NusaUI; if (!p || !U || !U.modal) { return; } st.sm = { tab: 'a' }; return U.modal({ tajuk: '🏛️ Ahli Parlimen', isi: '<div class="wk" data-wk-kad="sm">' + isi(p, 'sm') + '</div>' }); }

  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-wk]') : null; if (!b) { return; }
    var a = b.getAttribute('data-wk').split(':'), k = b.closest('[data-wk-kad]'), m = k ? k.getAttribute('data-wk-kad') : null; if (a[0] === 'buka') { buka(); return; } if (!m) { return; } var s = st[m];
    if (a[0] === 'tab') { s.tab = a[1]; } else if (a[0] === 'kod') { s.kod = a[1]; } else if (a[0] === 'ke') { s.kod = a[1]; s.tab = 'p'; } else if (a[0] === 'semua') { s.semua = !s.semua; } else if (a[0] === 'lagi') { s.had = (s.had || LANGKAH) + LANGKAH; } else if (a[0] === 'cuba') { gagal = false; } else { return; }
    var lama = a[0] === 'lagi' ? k.querySelectorAll('.wk-l li').length : 0; segar(m);
    var f = a[0] === 'tab' || a[0] === 'ke' ? k.querySelector('[data-wk="tab:' + s.tab + '"]') : a[0] === 'semua' ? k.querySelector('[data-wk="semua"]') : lama ? k.querySelectorAll('.wk-l button')[lama] : null; if (f) { f.focus({ preventScroll: a[0] !== 'ke' }); }
    if (a[0] === 'ke' && k.scrollIntoView) { k.scrollIntoView({ block: 'start' }); }
  });
  function ubah(ev) {
    var t = ev.target, k = t && t.closest ? t.closest('[data-wk-kad]') : null; if (!k) { return; } var m = k.getAttribute('data-wk-kad'), s = st[m];
    if (t.hasAttribute('data-wk-cari')) { s.cari = t.value; } else if (t.hasAttribute('data-wk-ng')) { s.ng = t.value; } else if (t.hasAttribute('data-wk-blok')) { s.blok = t.value; } else { return; }
    s.had = LANGKAH; var p = S.loadPlayer(), w = M.wakil(p), j = k.querySelector('[data-wk-jadual]'); if (w && j) { j.innerHTML = jadual(p, w, m); }
  }
  D.addEventListener('input', ubah); D.addEventListener('change', ubah);
  W.NusaWakilUI = { kabinet: kabinet, buka: buka, segar: segar };
})(window);
