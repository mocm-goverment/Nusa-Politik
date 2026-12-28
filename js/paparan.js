/* ==========================================================================
   Nusa Politik — js/paparan.js   (v7.26)  Visual & Scannability Upgrade
     1. Toast impak (kanan bawah): chip warna IP / MYR / AP / Reputasi / Stress / Sokongan. Dijana automatik daripada
        perubahan profil (S.subscribe), jadi semua tindakan tertangkap tanpa mengubah setiap fungsi. Perubahan berturutan
        dalam 0.4 saat digabung. toast(teks, jenis) lama masih berfungsi (mesej biasa).
     2. Log Aktiviti: butang loceng + drawer sisi; sumber data = p.log sedia ada (50 entri terakhir), tiada storan baharu.
     3. Kad Kerusi Parlimen / DUN (Kerajaan, Pembangkang, Bebas) dan Sentimen Pengundi (bar progres, langsung semasa kempen).
   Andaian: jumlah kerusi ialah ANGGARAN PERMAINAN daripada reputasi parti (paparan sahaja, tiada kesan pada keputusan
   permainan). Jika p.pru.nasional wujud (keputusan nasional Presiden), angkanya digunakan semula.
   Perlu dimuatkan SELEPAS js/save.js dan SEBELUM js/app.js.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.NusaPaparan = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';
  /** v10.0: parti Sarawak (PBB mod penuh; PRS dan lain-lain mod ringan) guna enjin Sarawak yang sama. */
  function SW(k) { return k === 'PBB' || k === 'PRS' || k === 'SUPP' || k === 'PDP' || k === 'PSB'; }
  function GRSk(k) { return k === 'GAGASAN' || k === 'PBS' || k === 'UPKO' || k === 'LDP' || k === 'PHRS' || k === 'PCS'; }   // v13.54: parti GRS

  var CONFIG = { JUMLAH_PARLIMEN: 222, MAJORITI: 112, GABUNG_MS: 400, MAKS_TOAST: 3, MAKS_BIASA: 4, MAKS_TELEFON: 2, MAKS_TERLEPAS: 6, TOAST_MS: 4000, BEBAS_MAKS: 8, KUNCI_LIHAT: 'myPolitik_logLihat', KUNCI_SENYAP: 'myPolitik_notifSenyap' };
  var BULAN = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
  var DUN_NEGERI = { perlis: 15, kedah: 36, kelantan: 45, terengganu: 32, 'pulau pinang': 40, perak: 59, pahang: 42, selangor: 56, 'negeri sembilan': 36, melaka: 28, johor: 56, sabah: 73, sarawak: 82 };   // bilangan kerusi DUN dipilih (anggaran)

  function S() { return root.MyPolitikSave || null; }
  function dok() { return root.document || null; }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function fmt(n) { return Math.abs(Number(n) || 0).toLocaleString('ms-MY'); }
  function tanda(n) { return n > 0 ? '+' : '−'; }

  /* ------------------------------------------------------------------------
     1. CHIP IMPAK (dikongsi oleh toast dan log)
     ------------------------------------------------------------------------ */
  /** perubahan: { ip, myr, ap, reputasi, stress, kesetiaan:{k:n} } -> [{ teks, kelas }] (kelas: g baik, r buruk, o amaran) */
  function chipDaripada(pb) {
    var c = [], lbl = (S() && S().KESETIAAN_LABEL) || {};
    function tambah(n, nama, baik, unit, pra) {
      if (!n) { return; }
      var teks = nama + ' ' + (pra ? pra + ' ' : '') + tanda(n) + (pra ? '' : '') + fmt(n) + (unit || '');
      c.push({ teks: pra ? nama + ' ' + tanda(n) + pra + ' ' + fmt(n) : teks, kelas: baik ? 'g' : 'r' });
    }
    if (pb.ip) { c.push({ teks: 'IP ' + tanda(pb.ip) + fmt(pb.ip), kelas: pb.ip > 0 ? 'g' : 'r' }); }
    if (pb.myr) { c.push({ teks: 'MYR ' + tanda(pb.myr) + fmt(pb.myr), kelas: pb.myr > 0 ? 'g' : 'r' }); }
    if (pb.ap) { c.push({ teks: 'AP ' + tanda(pb.ap) + fmt(pb.ap), kelas: pb.ap > 0 ? 'g' : 'r' }); }
    if (pb.reputasi) { c.push({ teks: 'Reputasi ' + tanda(pb.reputasi) + fmt(pb.reputasi), kelas: pb.reputasi > 0 ? 'g' : 'r' }); }
    if (pb.stress) { c.push({ teks: 'Stress ' + tanda(pb.stress) + fmt(pb.stress) + '%', kelas: pb.stress > 0 ? 'o' : 'g' }); }
    Object.keys(pb.kesetiaan || {}).forEach(function (k) {
      var n = pb.kesetiaan[k]; if (!n) { return; }
      c.push({ teks: (lbl[k] || k) + ' ' + tanda(n) + fmt(n), kelas: n > 0 ? 'g' : 'r' });
    });
    return c;
  }
  function chipHtml(c) { return c.map(function (x) { return '<span class="pp-chip pp-chip--' + x.kelas + '">' + esc(x.teks) + '</span>'; }).join(''); }

  /* ------------------------------------------------------------------------
     2. TOAST
     ------------------------------------------------------------------------ */
  function bekas() { var d = dok(); return d ? d.getElementById('toasts') : null; }
  function buangToast(t) { if (t && t.parentNode) { t.parentNode.removeChild(t); } }
  /* Mod senyap: pilihan per peranti (localStorage). Mesej ralat tetap dipaparkan. */
  function senyap() { try { return root.localStorage.getItem(CONFIG.KUNCI_SENYAP) === '1'; } catch (e) { return false; } }
  function setSenyap(v) {
    try { root.localStorage.setItem(CONFIG.KUNCI_SENYAP, v ? '1' : '0'); } catch (e) { /* abaikan */ }
    var st = bekas();
    if (v && st) { Array.prototype.slice.call(st.querySelectorAll('.pp-toast:not(.toast--danger)')).forEach(buangToast); }
    kemaskiniLoceng();
  }
  /* v16.20: telefon: paling banyak 2 notifikasi serentak. Yang dibuang awal: perubahan (sudah ada dalam log), kemudian mesej biasa
     (disimpan dalam loceng), dan ralat paling akhir. Notifikasi terbaharu sentiasa dipaparkan. */
  var terlepas = [], terlepasBaharu = 0;
  function telefon() { return !!(root.NusaTelefon && root.NusaTelefon.aktif()); }
  function hadTelefon(st, baharu) {
    var berat = function (x) { return x.classList.contains('pp-toast--impak') ? 0 : x.classList.contains('toast--danger') ? 2 : 1; };
    while (st.children.length > CONFIG.MAKS_TELEFON) {
      var x = Array.prototype.filter.call(st.children, function (k) { return k !== baharu; }).sort(function (a, b) { return berat(a) - berat(b); })[0];   // susunan stabil: yang paling lama dahulu
      if (berat(x)) { terlepas = [{ teks: x.__teks || x.textContent }].concat(terlepas).slice(0, CONFIG.MAKS_TERLEPAS); terlepasBaharu += 1; }
      buangToast(x);
    }
    kemaskiniLoceng();
  }
  function letak(t, ms) {
    var st = bekas(); if (!st) { return; }
    st.appendChild(t);
    var maks = t.classList.contains('pp-toast--impak') ? CONFIG.MAKS_TOAST : CONFIG.MAKS_BIASA;
    var semua = Array.prototype.filter.call(st.children, function (x) { return x.classList.contains('pp-toast--impak') === t.classList.contains('pp-toast--impak'); });
    while (semua.length > maks) { buangToast(semua.shift()); }
    if (telefon()) { hadTelefon(st, t); }
    var timer = setTimeout(function () { buangToast(t); }, ms);
    var bt = dok().createElement('div'); bt.className = 'pp-toast__bt';
    bt.innerHTML = '<button type="button" class="pp-toast__min" aria-label="Kecilkan notifikasi (senyap)" title="Kecilkan">\u2014</button><button type="button" class="pp-toast__x" aria-label="Tutup notifikasi" title="Tutup">\u2715</button>';
    t.appendChild(bt);
    t.addEventListener('click', function (ev) {
      clearTimeout(timer);
      if (ev.target.closest && ev.target.closest('.pp-toast__min')) { setSenyap(true); }
      buangToast(t);
    });
  }
  /** Mesej biasa (serasi dengan toast(teks, jenis) lama). */
  function toast(teks, jenis) {
    var d = dok(); if (!d || !bekas()) { return; }
    if (senyap() && jenis !== 'ralat') { kemaskiniLoceng(); return; }
    var t = d.createElement('div');
    t.className = 'toast pp-toast' + (jenis === 'ok' ? ' toast--success' : jenis === 'ralat' ? ' toast--danger' : '');
    t.setAttribute('role', jenis === 'ralat' ? 'alert' : 'status');
    t.textContent = teks; t.__teks = teks;                                  // teks asal (BM) untuk loceng
    letak(t, jenis === 'ralat' ? 5500 : CONFIG.TOAST_MS - 500);
  }
  /** Toast impak: tajuk + chip warna. */
  function toastImpak(tajuk, chip) {
    var d = dok(); if (!d || !bekas() || !chip.length || senyap()) { return; }
    var t = d.createElement('div');
    t.className = 'toast pp-toast pp-toast--impak';
    t.setAttribute('role', 'status');
    t.innerHTML = '<b class="pp-toast__tajuk">' + esc(tajuk) + '</b><div class="pp-chips">' + chipHtml(chip) + '</div><i class="pp-toast__masa" style="animation-duration:' + CONFIG.TOAST_MS + 'ms"></i>';
    letak(t, CONFIG.TOAST_MS);
  }

  /* Gabungan perubahan: kumpul dalam GABUNG_MS, kemudian satu toast. */
  var tunggu = null, timerGabung = null, snap = null, aktif = false;
  function kosong() { return { ip: 0, myr: 0, ap: 0, reputasi: 0, stress: 0, kesetiaan: {}, tajuk: '' }; }
  function tajukDaripadaLog(p) {
    var e = p && p.log && p.log[0];
    return e && e.masa && (Date.now() - new Date(e.masa).getTime() < 3000) ? (e.nama || e.tindakan || '') : '';
  }
  function siram() {
    timerGabung = null;
    var t = tunggu; tunggu = null;
    if (!t) { return; }
    var chip = chipDaripada(t);
    if (chip.length) { toastImpak(t.tajuk || 'Kemas kini', chip); }
    kemaskiniLoceng();
  }
  function ambilPerubahan(p, meta) {
    if (!aktif || !p || !meta || !meta.perubahan) { snap = p ? { stress: Number(p.stress) || 0 } : snap; return; }
    var pb = meta.perubahan, t = tunggu || (tunggu = kosong());
    ['ip', 'myr', 'ap', 'reputasi'].forEach(function (k) { t[k] += Number(pb[k]) || 0; });
    Object.keys(pb.kesetiaan || {}).forEach(function (k) { t.kesetiaan[k] = (t.kesetiaan[k] || 0) + pb.kesetiaan[k]; });
    var st = Number(p.stress) || 0;
    if (snap) { t.stress += st - snap.stress; }
    snap = { stress: st };
    var tj = tajukDaripadaLog(p); if (tj) { t.tajuk = tj; }
    if (timerGabung) { clearTimeout(timerGabung); }
    timerGabung = setTimeout(siram, CONFIG.GABUNG_MS);
  }

  /* ------------------------------------------------------------------------
     3. LOG AKTIVITI (drawer)
     ------------------------------------------------------------------------ */
  var penapis = 'semua';
  var PENAPIS = [
    ['semua', 'Semua', function () { return true; }],
    ['ip', 'IP', function (e) { return !!(e.perubahan && e.perubahan.ip); }],
    ['dana', 'Dana', function (e) { return !!(e.perubahan && e.perubahan.myr); }],
    ['pilihanraya', 'Pilihan raya', function (e) { return /^(pru|prk)/.test(e.tindakan || ''); }],
    ['kabinet', 'Kabinet', function (e) { return /(kabinet|lobi|rombak|elaun_kerajaan|lantik)/.test(e.tindakan || ''); }]
  ];
  function lihatTerakhir() { try { return root.localStorage.getItem(CONFIG.KUNCI_LIHAT) || ''; } catch (e) { return ''; } }
  function tandaLihat() { try { root.localStorage.setItem(CONFIG.KUNCI_LIHAT, new Date().toISOString()); } catch (e) { /* abaikan */ } }
  function bilBaharu(p) {
    var l = lihatTerakhir(); if (!p || !p.log) { return 0; }
    return p.log.filter(function (e) { return e.masa > l; }).length;
  }
  function kemaskiniLoceng() {
    var d = dok(), b = d && d.getElementById('pp-loceng'); if (!b || !S()) { return; }
    var n = bilBaharu(S().loadPlayer()) + terlepasBaharu, em = b.querySelector('em'), sy = senyap();
    if (em) { em.textContent = n > 99 ? '99+' : String(n); em.hidden = !n; }
    b.classList.toggle('pp-pil--penuh', n > 0 || sy);                       // teks \"Notifikasi\" hanya bila ada yang belum dibaca atau mod senyap
    b.classList.toggle('pp-pil--senyap', sy);
  }
  function htmlLog(p) {
    var log = (p && p.log) || [], fn = PENAPIS.filter(function (x) { return x[0] === penapis; })[0][2];
    var senarai = log.filter(fn), out = '', bulanSemasa = '';
    out += '<div class="pp-tapis" role="group" aria-label="Tapis log">' + PENAPIS.map(function (x) { return '<button type="button" data-pp-tapis="' + x[0] + '" aria-pressed="' + (x[0] === penapis) + '" class="' + (x[0] === penapis ? 'on' : '') + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>';
    if (!senarai.length) { return out + '<p class="pp-kosong">Tiada aktiviti untuk penapis ini.</p>'; }
    senarai.forEach(function (e) {
      var label = (BULAN[(e.bulan || 1) - 1] || '') + ' ' + (e.tahun || '');
      if (label !== bulanSemasa) { bulanSemasa = label; out += '<span class="pp-bulan">' + esc(label.toUpperCase()) + '</span>'; }
      var chip = e.perubahan ? chipDaripada(e.perubahan) : [];
      out += '<div class="pp-log"><b>' + esc(e.nama || e.tindakan || 'Aktiviti') + '</b>' + (chip.length ? '<div class="pp-chips">' + chipHtml(chip) + '</div>' : '') + '</div>';
    });
    return out;
  }
  function renderDrawer() {
    var d = dok(), isi = d && d.getElementById('pp-drawer-isi'); if (!isi || !S()) { return; }
    isi.innerHTML = htmlLog(S().loadPlayer());
  }
  function bukaLog() {
    var d = dok(), dr = d && d.getElementById('pp-drawer'); if (!dr) { return; }
    renderDrawer(); dr.classList.add('is-open'); dr.setAttribute('aria-hidden', 'false');
    tandaLihat(); kemaskiniLoceng();
    var t = d.getElementById('pp-drawer-tutup'); if (t) { t.focus(); }
  }
  function tutupLog() {
    var d = dok(), dr = d && d.getElementById('pp-drawer'); if (!dr || !dr.classList.contains('is-open')) { return; }
    dr.classList.remove('is-open'); dr.setAttribute('aria-hidden', 'true');
    var b = d.getElementById('pp-loceng'); if (b) { b.focus(); }
  }
  function htmlPop(p) {
    var log = ((p && p.log) || []).filter(function (e) { return e.perubahan && chipDaripada(e.perubahan).length; }).slice(0, 4);
    var h = '<div class="pp-pop__kepala"><b>Notifikasi terkini</b></div>';
    terlepas.forEach(function (x) { h += '<div class="pp-pop__baris pp-pop__mesej">' + esc(x.teks) + '</div>'; });   // v16.20
    if (!log.length && !terlepas.length) { h += '<p class="pp-kosong">Tiada notifikasi baharu.</p>'; }
    log.forEach(function (e) { h += '<div class="pp-pop__baris"><b>' + esc(e.nama || e.tindakan || 'Aktiviti') + '</b><div class="pp-chips">' + chipHtml(chipDaripada(e.perubahan)) + '</div></div>'; });
    h += '<div class="pp-pop__kaki"><button type="button" data-pp-lihat>Lihat semua \u203A Log Aktiviti</button><button type="button" data-pp-senyap aria-pressed="' + senyap() + '">' + (senyap() ? '\uD83D\uDD14 Aktifkan pop-up semula' : '\uD83D\uDD15 Senyapkan pop-up') + '</button></div>';
    return h;
  }
  function tutupPop(fokus) {
    var d = dok(), po = d && d.getElementById('pp-pop'); if (!po || po.hidden) { return; }
    po.hidden = true; var b = d.getElementById('pp-loceng'); if (b) { b.setAttribute('aria-expanded', 'false'); if (fokus) { b.focus(); } }
  }
  function togolPop() {
    var d = dok(), po = d && d.getElementById('pp-pop'), b = d && d.getElementById('pp-loceng'); if (!po || !S()) { return; }
    if (!po.hidden) { tutupPop(true); return; }
    po.innerHTML = htmlPop(S().loadPlayer()); po.hidden = false; b.setAttribute('aria-expanded', 'true');
    terlepasBaharu = 0; tandaLihat(); kemaskiniLoceng();
  }
  function pasangUI() {
    var d = dok(); if (!d || d.getElementById('pp-loceng')) { return; }
    var b = d.createElement('button');
    b.type = 'button'; b.id = 'pp-loceng'; b.className = 'pp-loceng'; b.setAttribute('aria-label', 'Notifikasi'); b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<span aria-hidden="true">🔔</span><span class="pp-pil__t">Notifikasi</span><em hidden>0</em><span class="pp-pil__a" aria-hidden="true">\u25B4</span>';
    d.body.appendChild(b);
    var po = d.createElement('div'); po.id = 'pp-pop'; po.className = 'pp-pop'; po.hidden = true; po.setAttribute('role', 'region'); po.setAttribute('aria-label', 'Notifikasi terkini');
    d.body.appendChild(po);
    po.addEventListener('click', function (ev) {
      var t = ev.target.closest ? ev.target.closest('button') : null; if (!t) { return; }
      if (t.hasAttribute('data-pp-lihat')) { tutupPop(false); bukaLog(); }
      else if (t.hasAttribute('data-pp-senyap')) { setSenyap(!senyap()); po.innerHTML = htmlPop(S().loadPlayer()); }
    });
    d.addEventListener('click', function (ev) { if (!po.hidden && !po.contains(ev.target) && !b.contains(ev.target)) { tutupPop(false); } });
    var dr = d.createElement('div');
    dr.id = 'pp-drawer'; dr.className = 'pp-drawer'; dr.setAttribute('role', 'dialog'); dr.setAttribute('aria-modal', 'true'); dr.setAttribute('aria-hidden', 'true'); dr.setAttribute('aria-label', 'Log Aktiviti');
    dr.innerHTML = '<div class="pp-drawer__panel"><div class="pp-drawer__kepala"><h2>📜 Log Aktiviti <small>50 terakhir</small></h2><button type="button" id="pp-drawer-tutup" aria-label="Tutup">✕</button></div><div id="pp-drawer-isi" class="pp-drawer__isi"></div></div>';
    d.body.appendChild(dr);
    b.addEventListener('click', togolPop);
    dr.addEventListener('click', function (ev) {
      if (ev.target === dr || (ev.target.id === 'pp-drawer-tutup')) { tutupLog(); return; }
      var t = ev.target.closest ? ev.target.closest('[data-pp-tapis]') : null;
      if (t) { penapis = t.getAttribute('data-pp-tapis'); renderDrawer(); }
    });
    d.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { tutupLog(); tutupPop(true); } });
  }

  /* ------------------------------------------------------------------------
     4. KERUSI PARLIMEN / DUN
     ------------------------------------------------------------------------ */
  function hash(t) { var h = 7; t = String(t || ''); for (var i = 0; i < t.length; i++) { h = (h * 31 + t.charCodeAt(i)) >>> 0; } return h; }
  /** v11.4: negeri DUN pemain (kerusi negeri lain jika bertanding di luar negeri cawangan). */
  function negeriPemainDUN(p) { var PR = root.MyPolitikPRU; try { return PR && PR.negeriADUN ? PR.negeriADUN(p) : (p.negeri || ''); } catch (e) { return p.negeri || ''; } }
  /** v13.31: kod negeri data peta daripada nama negeri (untuk kadar DUN PN). */
  var KOD_NEGERI = { 'johor': '1', 'kedah': '2', 'kelantan': '3', 'melaka': '4', 'negeri sembilan': '5', 'pahang': '6', 'pulau pinang': '7', 'perak': '8', 'perlis': '9', 'selangor': '10', 'terengganu': '11', 'sabah': '12', 'sarawak': '13' };
  function kodNegeriDUN(nama) { return KOD_NEGERI[String(nama || '').toLowerCase().replace(/^negeri\s+/, function (m) { return m; })] || ''; }
  function negeriDUN(p, negeri) {
    var n = String(negeri || negeriPemainDUN(p) || '').toLowerCase().replace(/^wp\s+/, 'wilayah ');
    if (/wilayah|kuala lumpur|putrajaya|labuan/.test(n)) { return 0; }
    return DUN_NEGERI[n] || 0;
  }
  /** Anggaran kerusi bagi satu pilihan raya (deterministik: benih = id + tahun/bulan rekod). */
  function anggarKerusi(p, rekod, opt) {
    var N = p.pru && p.pru.nasional;
    var rng = S().rngBerbenih(hash((p.id || '') + '|' + rekod.tahun + '|' + rekod.bulan));
    var J = CONFIG.JUMLAH_PARLIMEN, parti, rakan, bebas = Math.round(rng() * CONFIG.BEBAS_MAKS);
    if (N && typeof N.parti === 'number' && typeof N.rakan === 'number' && N.tahun === rekod.tahun && N.bulan === rekod.bulan) { parti = N.parti; rakan = N.rakan; }
    else {
      var pop = clamp((opt && opt.pop != null ? Number(opt.pop) : 45 + ((Number(p.reputasi) || 50) - 50) * 0.3) + (rng() * 12 - 6), 30, 70);      // v11.4: populariti parti semasa PRU jika ada
      parti = clamp(Math.round(J * (0.18 + (pop - 30) / 40 * 0.42) + (rng() * 16 - 8)), 30, 150);
      rakan = Math.min(J - parti, Math.round(J * (0.14 + rng() * 0.12)));
      var PASm = modGab(p);                                                                              // v13.34: PAS (PN) atau PKR (PH)
      if (PASm) { var kp = PASm.kerusiParlimen(pop, rng); parti = kp.parti; rakan = kp.rakan; }   // v13.31: PN (PAS + rakan) bermula lebih lemah di peringkat persekutuan
      if (p && (root.MyPolitikGabunganSendiri || require('./gabungan-sendiri.js')).ahliKecil(p)) { var aG = root.MyPolitikGabunganSendiri || require('./gabungan-sendiri.js'), sG = aG.asing(p, parti, rakan, pop, rekod.tahun, rekod.bulan, false); parti = sG.parti; rakan = sG.rakan; }   // v16.13: kerusi parti sendiri diasingkan daripada gabungan
      if (p && GRSk(p.parti)) {                                                          // v13.54: GRS = rakan Kerajaan Perpaduan (andaian 5-8 kerusi Parlimen)
        parti = 5 + Math.floor(rng() * 4); rakan = Math.min(J - parti, CONFIG.MAJORITI - parti + 8 + Math.floor(rng() * 30));
      }
      if (p && SW(p.parti) && p.parti !== 'PSB') {                                      // v13.21 (maklum balas pemain): GPS = blok Sarawak dalam Kerajaan Perpaduan (andaian: sentiasa dalam kerajaan persekutuan)
        parti = 23 + Math.floor(rng() * 6); rakan = Math.min(J - parti, CONFIG.MAJORITI - parti + 8 + Math.floor(rng() * 30));
      }
    }
    var GSm = p && p.parti === 'PSENDIRI' ? root.MyPolitikGabunganSendiri || (typeof require === 'function' ? require('./gabungan-sendiri.js') : null) : null, zGS = null, sGS = 0;   // v16.14: gabungan yang diketuai pemain
    if (GSm && GSm.gs(p) && !GSm.gab(p)) {
      var Ng = N && N.gs && N.tahun === rekod.tahun && N.bulan === rekod.bulan ? N : null, rkG = GSm.kerusiRakan(p, rekod.tahun, rekod.bulan); if (Ng) { sGS = Ng.gs.s; } else { rakan = rkG.reduce(function (a, z) { return a + z.n; }, 0); sGS = parti + rakan; }
      zGS = GSm.pecahGS(p, sGS, rekod.tahun, rekod.bulan, Ng ? Ng.gabungan : null); zGS.gs.r = Ng ? Ng.gs.r : rkG; bebas = zGS.bebas;
    }
    bebas = Math.min(bebas, J - parti - rakan);
    var Ngab = N && N.gabungan && N.tahun === rekod.tahun && N.bulan === rekod.bulan ? N : null;      // v13.33: rakan gabungan dipilih Presiden
    if (Ngab) { bebas = Math.max(0, bebas - (Number(Ngab.ambilBebas) || 0)); }
    var lawan = J - parti - rakan - bebas, gabung = parti + rakan, kerajaan = gabung >= CONFIG.MAJORITI;
    var o = { tahun: rekod.tahun, bulan: rekod.bulan, parti: parti, rakan: rakan, pembangkang: lawan, bebas: bebas, kerajaan: kerajaan };
    if (zGS) { o.pecah = zGS.pecah; o.gs = zGS.gs; }
    if (Ngab) { o.gabungan = Ngab.gabungan.slice(); o.ubah = Object.assign({ PH: 0, PN: 0 }, Ngab.ubah || {}); o.pecahTetap = false; }
    var ngr = (opt && opt.negeri) || negeriPemainDUN(p), dun = negeriDUN(p, ngr);
    if (dun) {
      var skala = (kerajaan ? gabung : J - gabung) / J, nBebas = Math.round(rng() * 2);
      var kr = clamp(Math.round(dun * (kerajaan ? clamp(gabung / J + (rng() * 0.1 - 0.05), 0.3, 0.8) : clamp(gabung / J + (rng() * 0.1 - 0.05), 0.15, 0.6))), 1, dun - nBebas - 1);
      var PASd = modGab(p);
      var SBd = p && (GRSk(p.parti) || p.parti === 'WARISAN') && /sabah/i.test(String(ngr)) && p.pru && p.pru.sabahPRN ? p.pru.sabahPRN : null;   // v13.54: GRS: kerusi DUN Sabah ikut anggaran PRN
      if (SBd && p.parti === 'WARISAN') { kr = SBd.kerajaanWarisan ? SBd.Warisan + Math.floor(SBd.lain / 2) : SBd.Warisan; nBebas = Math.min(nBebas, dun - kr); }
      else if (SBd) { kr = SBd.kerajaanGRS === false ? SBd.GRS + SBd.UPKO : SBd.GRS + SBd.UPKO + SBd.BN + Math.floor(SBd.lain / 2); nBebas = Math.min(nBebas, dun - kr); }
      if (PASd) { var popD = opt && opt.pop != null ? Number(opt.pop) : 45 + ((Number(p.reputasi) || 50) - 50) * 0.3; kr = clamp(Math.round(dun * PASd.kadarDUN(kodNegeriDUN(ngr), popD, rng)), 0, dun - nBebas); }   // v13.31: kekuatan PN ikut negeri
      o.dun = { jumlah: dun, kerajaan: kr, bebas: nBebas, pembangkang: dun - kr - nBebas, negeri: ngr };
      void skala;
    }
    /* v13.33: pemain bukan Presiden: NPC Presiden parti membentuk gabungan jika gabungan sendiri kurang majoriti (js/rundingan.js). */
    var presidenP = p && (/^Presiden$/i.test(String(p.jawatan || '')) || (Array.isArray(p.jawatanList) ? p.jawatanList : []).some(function (j) { return /^Presiden$/i.test(String(j && j.jawatan || '')); }));
    var RG = !Ngab && !kerajaan && !presidenP && !adalahBERJASA(p) && !(N && N.tahun === rekod.tahun && N.bulan === rekod.bulan) ? (root.MyPolitikRundingan || (typeof require === 'function' ? (function () { try { return require('./rundingan.js'); } catch (e) { return null; } })() : null)) : null;
    var hP = RG && RG.npcPenuh ? RG.npcPenuh(p, o) : null, hN = hP && hP.hasil.berjaya ? hP.hasil : null;
    if (hP) { o.rundingNPC = { rakan: o.rakan, bebas: o.bebas, pembangkang: o.pembangkang, setuju: hP.hasil.setuju.map(function (x) { return x.kod; }) }; }   // v16.26: keadaan sebelum rundingan (js/meja.js)
    if (hN) {
      o.rakan += hN.tambah; o.bebas = Math.max(0, o.bebas - hN.ambilBebas); o.pembangkang = J - o.parti - o.rakan - o.bebas;
      o.ubah = { PH: hN.ubah.PH, PN: hN.ubah.PN }; o.pecahTetap = false; o.kerajaan = true; o.gabungan = hN.setuju.map(function (x) { return x.kod; }); o.npcGabungan = true;
    }
    if (typeof window !== 'undefined' && window.NusaMod && window.NusaMod.ubahKerusi) { window.NusaMod.ubahKerusi(o, CONFIG.JUMLAH_PARLIMEN, CONFIG.MAJORITI); }   // NUSA MOD
    return o;
  }
  function kunciRekod(p) {
    var sj = p && p.pru && Array.isArray(p.pru.sejarah) ? p.pru.sejarah : [];
    return sj.length ? sj[sj.length - 1] : null;
  }
  /* v13.85 (maklum balas pemain): selepas lompat parti, kerusi PRU terakhir kekal sama; hanya label blok bertukar ikut parti baharu.
     Slot paparan: BN = gabungan parti pemain; PH / PN = dua gabungan lain (pemain PN: slot PN = BN; pemain PH: slot PH = BN).
     ANDAIAN: hanya BN, PH dan PN; jika parti lama berada dalam kerajaan berbilang gabungan dan parti baharu di luarnya,
     seluruh blok kerajaan dipaparkan di bawah label gabungan parti lama. */
  function gabKod(kod) { return /^(PAS|BERSATU|PEJUANG)$/.test(kod) ? 'PN' : /^(PKR|DAP|AMANAH)$/.test(kod) ? 'PH' : /^(UMNO|MCA|MIC|PPP)$/.test(kod) ? 'BN' : null; }
  function slotGab(G) { return { BN: G, PH: G === 'PH' ? 'BN' : 'PH', PN: G === 'PN' ? 'BN' : 'PN' }; }
  function tukarLompat(p, r) {
    var L = p.lompatKerusi, go = L && gabKod(L.dari), gn = gabKod(p.parti);
    if (!L || !L.k || !go || !gn || L.k.tahun !== r.tahun || L.k.bulan !== r.bulan) { return null; }
    var v = kerusiGabungan(Object.assign({}, p, { parti: L.dari, id: L.id || p.id, kerusiNasional: L.k })); if (!v) { return null; }
    if (go === gn) { return Object.assign(JSON.parse(JSON.stringify(L.k)), { lompatDari: L.dari }); }
    var so = slotGab(go), sn = slotGab(gn);
    function nyata(x) { var o = {}; ['BN', 'PH', 'PN'].forEach(function (s) { o[so[s]] = x[s]; }); return o; }
    var R = nyata(v), gov = v.kerajaanBN && Array.isArray(L.k.gabungan) && L.k.gabungan.length ? [go].concat(L.k.gabungan) : [go];
    var k = { tahun: r.tahun, bulan: r.bulan, bebas: v.LAIN, ubah: { PH: 0, PN: 0 }, lompatDari: L.dari };
    if (v.kerajaanBN && gov.indexOf(gn) >= 0) {                                       // parti baharu dalam blok kerajaan yang sama
      k.parti = L.k.parti + (R[gn] || 0); k.rakan = L.k.rakan; k.gabungan = gov.filter(function (x) { return x !== gn; });
      k.pecah = { PH: sn.PH === go ? 0 : R[sn.PH] || 0, PN: sn.PN === go ? 0 : R[sn.PN] || 0 };
    } else { k.parti = R[gn] || 0; k.rakan = 0; k.pecah = { PH: R[sn.PH] || 0, PN: R[sn.PN] || 0 }; }
    k.pembangkang = k.pecah.PH + k.pecah.PN; k.kerajaan = k.parti + k.rakan >= CONFIG.MAJORITI;
    if (v.dun && L.k.dun) { var D = nyata(v.dun); k.dun = { jumlah: v.dun.jumlah, kerajaan: D[gn] || 0, bebas: v.dun.LAIN, negeri: L.k.dun.negeri, pecah: { PH: D[sn.PH] || 0, PN: D[sn.PN] || 0 }, ubah: { PH: 0, PN: 0 } }; k.dun.pembangkang = k.dun.pecah.PH + k.dun.pecah.PN; }
    return k;
  }
  /** Jana & simpan anggaran bagi PRU terakhir jika belum ada (idempotent). Pulang p.kerusiNasional atau null. */
  /** v16.53 (baris 167): PRN satu negeri: kerusi Parlimen lama kekal, hanya kerusi DUN diganti. */
  function gabungPRN(lama, baru) { if (!lama || typeof lama.parti !== 'number') { return baru; } return Object.assign({}, lama, { tahun: baru.tahun, bulan: baru.bulan, tahunPL: lama.tahunPL || lama.tahun, dun: baru.dun || lama.dun }); }
  function kemaskiniKerusi(p) {
    if (!p || !S()) { return null; }
    var r = kunciRekod(p); if (!r) { return null; }
    var k = p.kerusiNasional;
    if (k && k.tahun === r.tahun && k.bulan === r.bulan) { return k; }
    var baru = p.lompatKerusi ? tukarLompat(p, r) : null;                                // v13.85: lompat parti: kerusi sama, perspektif parti baharu
    if (baru) { var hl = S().applyEffects({}, { kiraTindakan: false, patch: { kerusiNasional: baru, lompatKerusi: null } }); return hl && hl.ok ? baru : null; }
    baru = anggarKerusi(p, r); if (r.prn) { baru = gabungPRN(k, baru); }
    var h = S().applyEffects({}, { kiraTindakan: false, patch: { kerusiNasional: baru } });
    return h && h.ok ? baru : null;
  }
  function bar(segmen, majoriti) {
    var jumlah = segmen.reduce(function (a, s) { return a + s.n; }, 0) || 1;
    return '<div class="pp-stack" role="img" aria-label="' + esc(segmen.map(function (s) { return s.nama + ' ' + s.n; }).join(', ')) + '">' +
      segmen.filter(function (s) { return s.n > 0; }).map(function (s) { return '<i style="width:' + (s.n / jumlah * 100).toFixed(2) + '%;background:' + s.warna + '">' + (s.n / jumlah > 0.09 ? esc((s.label !== undefined ? s.label : s.nama) + (s.label === '' ? '' : ' ' + s.n)) : '') + '</i>'; }).join('') +
      (majoriti ? '<span class="pp-maj" style="left:' + (majoriti / jumlah * 100).toFixed(2) + '%" title="Majoriti ' + majoriti + '"></span>' : '') + '</div>';
  }
  function legend(segmen) { return '<div class="pp-leg">' + segmen.map(function (s) { return '<span style="--c:' + s.warna + '">' + esc(s.nama) + ' ' + s.n + '</span>'; }).join('') + '</div>'; }
  /* v7.52: nama gabungan sebenar. Warna mengikut nama warna rasmi (BN biru diraja, PH merah, PN biru tua); hex ialah anggaran. */
  var GABUNGAN = {
    BN: { nama: 'Barisan Nasional', pendek: 'BN', warna: '#2D50B8' },
    PH: { nama: 'Pakatan Harapan', pendek: 'PH', warna: '#D7263D' },
    PN: { nama: 'Perikatan Nasional', pendek: 'PN', warna: '#0B2A5B' },
    LAIN: { nama: 'Bebas & lain-lain', pendek: 'Bebas', warna: '#7A808C' }
  };
  /** v13.31: pemain PAS = slot gabungan pemain ialah Perikatan Nasional; slot lawan 'PN' dalaman mewakili Barisan Nasional. */
  function kodP(p) { var G = root.MyPolitikGabunganSendiri || null; if (!G && typeof require === 'function') { try { G = require('./gabungan-sendiri.js'); } catch (e) { G = null; } } return G && G.kodP ? G.kodP(p) : p && p.parti; }   // v16.47: parti yang bertukar gabungan
  function kodG(p) { var G = root.MyPolitikGabunganSendiri || null; if (!G && typeof require === 'function') { try { G = require('./gabungan-sendiri.js'); } catch (e) { G = null; } } return G ? G.wakilKod(p) : p && p.parti; }   // v16.13: parti sendiri dalam gabungan
  function adalahPN(p) { return !!p && (kodG(p) === 'PAS' || kodP(p) === 'BERSATU'); }   // v13.89: BERSATU
  /** v13.34: pemain PKR = slot gabungan pemain ialah Pakatan Harapan; slot lawan 'PH' dalaman mewakili Barisan Nasional. */
  function dipecatPp(p) { var PRx = root.MyPolitikPRU; try { return !!(p && PRx && PRx.dipecat && PRx.dipecat(p)); } catch (e) { return false; } }   // v15.18: bukan ahli parti (Bebas)
  function adalahPH(p) { return !!p && (kodG(p) === 'PKR' || kodP(p) === 'DAP' || kodP(p) === 'AMANAH'); }   // v13.37: DAP juga
  function modGab(p) {
    if (kodP(p) === 'TGSOLO') { return root.MyPolitikTukarGabungan.SOLO; }   // v16.47
    var n = p && kodP(p) === 'BERSATU' ? ['MyPolitikBersatu', './bersatu.js'] : adalahPN(p) ? ['MyPolitikPAS', './pas.js'] : p && kodG(p) === 'PSENDIRI' ? ['MyPolitikPartiSendiri', './parti-sendiri.js'] : p && kodP(p) === 'PSM' ? ['MyPolitikPSM', './psm.js'] : p && kodP(p) === 'BERSAMA' ? ['MyPolitikBersama', './bersama.js'] : p && kodP(p) === 'MUDA' ? ['MyPolitikMuda', './muda.js'] : p && kodP(p) === 'BERJASA' ? ['MyPolitikBERJASA', './berjasa.js'] : p && kodP(p) === 'WARISAN' ? ['MyPolitikWarisan', './warisan.js'] : p && kodP(p) === 'DAP' ? ['MyPolitikDAP', './dap.js'] : p && kodP(p) === 'AMANAH' ? ['MyPolitikAmanah', './amanah.js'] : adalahPH(p) ? ['MyPolitikPKR', './pkr.js'] : null; if (!n) { return null; }
    return root[n[0]] || (typeof require === 'function' ? (function () { try { return require(n[1]); } catch (e) { return null; } })() : null);
  }
  /** v13.53: BERJASA (tanpa gabungan): slot 'PH' = Kerajaan Perpaduan (PH + BN), slot 'PN' = Perikatan Nasional. */
  function adalahBERJASA(p) { return !!p && (kodP(p) === 'BERJASA' || kodP(p) === 'PSM' || kodP(p) === 'BERSAMA' || kodP(p) === 'MUDA' || kodG(p) === 'PSENDIRI' || kodP(p) === 'TGSOLO' || kodP(p) === 'WARISAN'); }   // v13.55: Warisan juga parti tanpa gabungan
  function lawanGab(p) { if (p && p.parti === 'WARISAN') { return { PH: { nama: 'GRS & Kerajaan Perpaduan', pendek: 'Kerajaan', warna: '#1E5AA8' }, PN: GABUNGAN.PN }; } if (p && GRSk(p.parti)) { return { PH: { nama: 'Warisan', pendek: 'Warisan', warna: '#1E9E8A' }, PN: GABUNGAN.PN }; } if (p && p.kerusiNasional && p.kerusiNasional.gs && (p.kerusiNasional.gabungan || []).indexOf('BN') >= 0) { return { PH: GABUNGAN.PH, PN: GABUNGAN.PN }; } if (adalahBERJASA(p)) { return { PH: { nama: 'Kerajaan Perpaduan (PH + BN)', pendek: 'PH+BN', warna: GABUNGAN.PH.warna }, PN: GABUNGAN.PN }; } return adalahPN(p) ? { PH: GABUNGAN.PH, PN: GABUNGAN.BN } : adalahPH(p) ? { PH: GABUNGAN.BN, PN: GABUNGAN.PN } : { PH: GABUNGAN.PH, PN: GABUNGAN.PN }; }
  /** Pecah kerusi pembangkang kepada PH/PN (anggaran deterministik). Jika parti anda kalah, PH diberi bahagian lebih besar (gabungan pembangkang utama). */
  function pecahPembangkang(p, k, jumlah, kerajaan, kunci) {
    var u = kunci === 'dun' ? (k.dun && k.dun.ubah) : k.ubah, uPH = u ? Number(u.PH) || 0 : 0, uPN = u ? Number(u.PN) || 0 : 0;   // v13.26: pelarasan PRK (js/kerusi-semasa.js)
    var pc = kunci === 'dun' ? (k.dun && k.dun.pecah) : k.pecah;                      // v13.85: pecahan tetap selepas lompat parti
    if (pc) { var PHt = clamp((Number(pc.PH) || 0) + uPH, 0, jumlah); return { PH: PHt, PN: Math.max(0, jumlah - PHt) }; }
    var asal = jumlah - uPH - uPN;
    if (kunci === 'parlimen' && k.pecahTetap != null) { kerajaan = k.pecahTetap; }                    // v13.33: pecahan asal sebelum rundingan gabungan
    var rng = S().rngBerbenih(hash((p.id || '') + '|' + k.tahun + '|' + k.bulan + '|' + kunci)), r = adalahPH(p) && kunci === 'parlimen' ? 0.22 + rng() * 0.12 : kerajaan ? 0.4 + rng() * 0.3 : 0.6 + rng() * 0.25, ph = Math.round(asal * r);   // v13.34: PKR: slot 'PH' = BN (~25-40 kerusi)
    var PH = Math.max(0, ph + uPH); return { PH: PH, PN: Math.max(0, jumlah - PH) };
  }
  /** v9.5: nama gabungan parti pemain (slot 'BN'): UMNO = Barisan Nasional; PBB = Gabungan Parti Sarawak (DUN) / Kerajaan Perpaduan (persekutuan). */
  function labelBN(p, dun) {
    if (p && p.parti === 'PSB' && !dun) { return { nama: 'Parti Sarawak Bersatu', pendek: 'PSB' }; }   // v10.3: pembangkang di luar Kerajaan Perpaduan
    if (p && SW(p.parti)) { return dun ? { nama: 'Gabungan Parti Sarawak', pendek: 'GPS' } : { nama: 'Kerajaan Perpaduan', pendek: 'Perpaduan' }; }
    if (p && p.parti === 'WARISAN') { return { nama: 'Warisan', pendek: 'Warisan', warna: '#4FB3E8' }; }   // v13.55
    if (p && p.parti === 'PSENDIRI' && p.partiSendiri && p.partiSendiri.gs) { return { nama: p.partiSendiri.gs.nm, pendek: p.partiSendiri.gs.sk, warna: root.MyPolitikGabunganSendiri ? root.MyPolitikGabunganSendiri.warnaGS(p.partiSendiri.gs) : '#5B2A86' }; }   // v16.14
    if (p && kodG(p) === 'PSENDIRI' && p.partiSendiri) { return { nama: p.partiSendiri.nm, pendek: p.partiSendiri.sk, warna: p.partiSendiri.warna || '#555B66' }; }   // v16.11
    if (kodP(p) === 'TGSOLO') { return root.MyPolitikTukarGabungan.labelSolo(p); }   // v16.47
    if (p && kodP(p) === 'MUDA') { return { nama: 'Ikatan Demokratik Malaysia', pendek: 'MUDA', warna: '#1B1B1B' }; }   // v16.16
    if (p && kodP(p) === 'BERSAMA') { return { nama: 'Parti Bersama Malaysia', pendek: 'BERSAMA', warna: '#F5C518' }; }   // v16.15
    if (p && kodP(p) === 'PSM') { return { nama: 'Parti Sosialis Malaysia', pendek: 'PSM', warna: '#C8102E' }; }   // v14.96
    if (adalahBERJASA(p)) { return { nama: 'BERJASA', pendek: 'BERJASA', warna: '#76094A' }; }   // v13.53
    if (p && GRSk(p.parti)) { return dun ? { nama: 'Gabungan Rakyat Sabah', pendek: 'GRS', warna: '#1E5AA8' } : { nama: 'Kerajaan Perpaduan', pendek: 'Perpaduan' }; }   // v13.54
    if (adalahPN(p)) { return { nama: 'Perikatan Nasional', pendek: 'PN', warna: '#0B2A5B' }; }   // v13.31
    if (adalahPH(p)) { return { nama: 'Pakatan Harapan', pendek: 'PH', warna: '#E10600' }; }   // v13.34
    return GABUNGAN.BN;
  }
  function segGabungan(n, bn, lw) {
    bn = bn || GABUNGAN.BN; lw = lw || { PH: GABUNGAN.PH, PN: GABUNGAN.PN };
    function g(k) { return k === 'BN' ? { nama: bn.nama, pendek: bn.pendek, warna: bn.warna || GABUNGAN.BN.warna } : k === 'LAIN' ? GABUNGAN.LAIN : lw[k]; }
    var Sx = root.MyPolitikSave, px = null; try { px = Sx && Sx.loadPlayer ? Sx.loadPlayer() : null; } catch (e) { px = null; } var bekas = dipecatPp(px);   // v15.18
    return ['BN', 'PH', 'PN', 'LAIN'].map(function (k) { var x = g(k); return { nama: x.nama + (k === 'BN' ? (bekas ? ' (bekas parti anda)' : ' (★ parti anda)') : ''), n: n[k], warna: x.warna, kod: k, label: k === 'LAIN' ? '' : x.pendek }; });
  }
  /** Selaras dengan permainan: BN membentuk kerajaan jika kerusinya mencapai ambang; jika tidak, pihak pembangkang membentuk kerajaan (diketuai PH atau PN yang lebih besar). */
  function ayatKerajaan(tajuk, n, ambang, bn, lw) {
    bn = bn || GABUNGAN.BN; var G = lw || { PH: GABUNGAN.PH, PN: GABUNGAN.PN };
    if (n.BN >= ambang) { return '<b>' + tajuk + ': ' + bn.nama + '</b> (' + n.BN + ' kerusi, majoriti ' + ambang + ').'; }
    var ketua = n.PH >= n.PN ? 'PH' : 'PN', lain = ketua === 'PH' ? 'PN' : 'PH', opp = n.PH + n.PN + n.LAIN;
    if (opp >= ambang) {
      return '<b>' + tajuk + ': gabungan pembangkang diketuai ' + G[ketua].nama + '</b> (' + G[ketua].pendek + ' ' + n[ketua] + ' + ' + G[lain].pendek + ' ' + n[lain] + ' + lain-lain ' + n.LAIN + ' = ' + opp + ' kerusi, majoriti ' + ambang + '). ' +
        bn.nama + ' menjadi pembangkang (' + n.BN + ' kerusi).';
    }
    return '<b>Tiada majoriti</b> (perlu ' + ambang + '): ' + bn.pendek + ' ' + n.BN + ', ' + G.PH.pendek + ' ' + n.PH + ', ' + G.PN.pendek + ' ' + n.PN + '. Kerajaan minoriti atau gabungan baharu perlu dibentuk.';
  }
  /** v7.55: kerusi mengikut gabungan (untuk Dewan Rakyat): { jumlah, ambang, BN, PH, PN, LAIN, rakan, kerajaanBN, tahun, bulan, dun? } atau null jika belum ada PRU. */
  function kerusiGabungan(p) {
    var k = p && p.kerusiNasional; if (!k || typeof k.parti !== 'number') { return null; }
    var pp = pecahPembangkang(p, k, k.pembangkang, k.kerajaan, 'parlimen'), o = { jumlah: CONFIG.JUMLAH_PARLIMEN, ambang: CONFIG.MAJORITI, BN: k.parti + k.rakan, rakan: k.rakan, PH: pp.PH, PN: pp.PN, LAIN: k.bebas, kerajaanBN: (k.parti + k.rakan) >= CONFIG.MAJORITI, tahun: k.tahun, bulan: k.bulan };
    if (k.dun) {
      var amb = Math.floor(k.dun.jumlah / 2) + 1, pd = pecahPembangkang(p, k, k.dun.pembangkang, k.dun.kerajaan >= amb, 'dun');
      o.dun = { jumlah: k.dun.jumlah, ambang: amb, BN: k.dun.kerajaan, PH: pd.PH, PN: pd.PN, LAIN: k.dun.bebas, kerajaanBN: k.dun.kerajaan >= amb };
    }
    return o;
  }
  /** v13.15: kerusi Friends of BN dalam kiraan BN (pemain BN sahaja). */
  function fbnNota(p) { var F = root.MyPolitikFBN, n = F && F.kerusiMenang ? F.kerusiMenang(p) : 0; return n ? ' BN termasuk Friends of BN ' + n + ' kerusi.' : ''; }
  function htmlKerusi(p) {
    var k = p.kerusiNasional, r = kunciRekod(p);
    if (!k || !r) { return '<p class="pp-nota">Belum ada keputusan PRU. Anggaran kerusi muncul selepas pilihan raya pertama.</p>'; }
    var gabung = k.parti + k.rakan, pp = pecahPembangkang(p, k, k.pembangkang, k.kerajaan, 'parlimen');
    var lbP = labelBN(p, false); if (Array.isArray(k.gabungan) && k.gabungan.length) { lbP = { nama: lbP.nama + ' + ' + k.gabungan.join(' + '), pendek: lbP.pendek + '+', warna: lbP.warna }; }   // v13.33
    var np = { BN: gabung, PH: pp.PH, PN: pp.PN, LAIN: k.bebas }, seg = segGabungan(np, lbP, lawanGab(p));
    var h = '<h4>Kerusi Parlimen <small>PRU ' + esc(k.tahunPL || k.tahun) + ' · anggaran</small></h4>' + bar(seg, CONFIG.MAJORITI) + legend(seg) +
      '<p class="pp-nota">' + ayatKerajaan('Kerajaan persekutuan', np, CONFIG.MAJORITI, lbP, lawanGab(p)) + fbnNota(p) + ' Garis putus = majoriti.</p>';
    if (root.NusaWakilUI) { h += '<button type="button" class="btn btn--sm btn--block" data-wk="buka">🗺️ <span>Lihat 222 Ahli Parlimen</span></button>'; }   // v16.09
    if (k.dun) {
      var amb = Math.floor(k.dun.jumlah / 2) + 1, pd = pecahPembangkang(p, k, k.dun.pembangkang, k.dun.kerajaan >= amb, 'dun'), nd = { BN: k.dun.kerajaan, PH: pd.PH, PN: pd.PN, LAIN: k.dun.bebas }, jumDun = k.dun.jumlah;
      var SWp = SW(p.parti) ? (root.MyPolitikSarawak || (typeof require === 'function' ? require('./sarawak.js') : null)) : null;                          // v9.5: PBB: kerusi DUN Sarawak (82) sama dengan sidang DUN
      if (SWp && SWp.kerusiDewan) { var PRp = root.MyPolitikPRU, sta = PRp && PRp.semuaStatus ? PRp.semuaStatus(p).filter(function (x) { return x.jenis === 'ADUN'; })[0] : null, kd = SWp.kerusiDewan(p, sta ? sta.kerajaan : true); if (kd) { nd = { BN: kd.BN, PH: kd.PH, PN: kd.PN, LAIN: kd.LAIN }; amb = kd.ambang; jumDun = kd.jumlah; } }
      var sd = segGabungan(nd, labelBN(p, true), lawanGab(p));
      h += '<h4 class="pp-sub">Kerusi DUN <small>' + esc(k.dun.negeri || p.negeri) + ' · ' + jumDun + ' kerusi · anggaran</small></h4>' + bar(sd, amb) + legend(sd) +
        '<p class="pp-nota">' + ayatKerajaan('Kerajaan negeri', nd, amb, labelBN(p, true), lawanGab(p)) + '</p>';
      if (root.NusaWakilUI && root.NusaWakilUI.bukaDUN) { h += '<button type="button" class="btn btn--sm btn--block" data-wkd="buka">🏛️ <span>Lihat ' + jumDun + ' ADUN</span></button>'; }   // v16.43
    }
    return h;
  }

  /* ------------------------------------------------------------------------
     5. SENTIMEN PENGUNDI (bar progres)
     ------------------------------------------------------------------------ */
  function pb(nama, nilai, warna) {
    var n = clamp(Math.round(Number(nilai) || 0), 0, 100);
    return '<div class="pp-pb"><div class="pp-pb__t"><span>' + esc(nama) + '</span><b>' + n + '%</b></div><div class="pp-pb__b" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + n + '" aria-label="' + esc(nama) + '"><i style="width:' + n + '%;background:' + warna + '"></i></div></div>';
  }
  function htmlSentimen(p) {
    var PR = root.MyPolitikPRU, a = p.pru && p.pru.aktif;
    if (PR && a && a.fasa === 'kempen' && a.candidateType && a.candidateType !== 'NONE') {
      var h;
      try { h = PR.hitungKeputusan(p, a, { rng: function () { return 0.5; } }); } catch (e) { h = null; }
      if (h && h.pecah) {
        var seg = h.pecah.map(function (x) { return { nama: x.ke === 'anda' ? 'Anda' : x.ke === 'rakan' ? 'Rakan' : 'Lawan', n: x.nilai, warna: x.ke === 'anda' ? '#C8102E' : x.ke === 'rakan' ? '#2B6CB0' : '#555B66' }; });
        return '<h4>Sentimen Kempen <small>PRU <span class="pp-live">LANGSUNG</span></small></h4>' + bar(seg, 0) + legend(seg) +
          '<p class="pp-nota">Hari ' + (a.hari || 0) + '/' + ((a.hari || 0) + (a.campaignDaysLeft || 0)) + ' · anggaran semasa, berubah selepas setiap tindakan kempen.</p>';
      }
    }
    var kes = p.kesetiaan || {}, kab = p.kabinet || {};
    var pop = kab.hasGovernmentRole ? kab.popularitiNasional : 45 + ((Number(p.reputasi) || 50) - 50) * 0.3;
    if (dipecatPp(p)) { return '<h4>Sentimen Pengundi <small>fasa biasa · Bebas</small></h4>' + pb('Sokongan akar umbi', kes.akarUmbi, '#C8102E') + pb('Reputasi', p.reputasi, '#14994F'); }   // v15.18: tiada AJK / populariti parti bagi Bebas
    return '<h4>Sentimen Pengundi <small>fasa biasa</small></h4>' + pb('Sokongan akar umbi', kes.akarUmbi, '#C8102E') + pb('Sokongan AJK', kes.ajk, '#2B6CB0') + pb('Populariti parti', pop, '#14994F');
  }

  /* ------------------------------------------------------------------------
     6. RENDER & MULA
     ------------------------------------------------------------------------ */
  function render(p) {
    var d = dok(); if (!d || !p || !S()) { return; }
    var k = d.getElementById('pp-kerusi'), s = d.getElementById('pp-sentimen');
    try { p = kemaskiniKerusi(p) ? S().loadPlayer() : p; } catch (e) { /* paparan tidak kritikal */ }
    if (k) { k.innerHTML = htmlKerusi(p); }
    if (s) { s.innerHTML = htmlSentimen(p); }
    kemaskiniLoceng();
  }
  function mula() {
    var d = dok(); if (!d || !S()) { return; }
    pasangUI();
    var p = S().loadPlayer(); snap = p ? { stress: Number(p.stress) || 0 } : null;
    S().subscribe(ambilPerubahan);
    aktif = true;
    kemaskiniLoceng();
  }
  if (dok()) { if (dok().readyState === 'loading') { dok().addEventListener('DOMContentLoaded', function () { try { mula(); } catch (e) { /* abaikan */ } }); } else { try { mula(); } catch (e) { /* abaikan */ } } }

  return { CONFIG: CONFIG, toast: toast, toastImpak: toastImpak, chipDaripada: chipDaripada, render: render, anggarKerusi: anggarKerusi, gabungPRN: gabungPRN, kemaskiniKerusi: kemaskiniKerusi, htmlKerusi: htmlKerusi, kerusiGabungan: kerusiGabungan, lawanGab: lawanGab, labelBN: labelBN, pecahPembangkang: pecahPembangkang, htmlSentimen: htmlSentimen, bukaLog: bukaLog, tutupLog: tutupLog, senyap: senyap, setSenyap: setSenyap, mula: mula };
});
