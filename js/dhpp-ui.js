/* ==========================================================================
   Nusa Politik — js/dhpp-ui.js   (v14.91)
   1. kad(p): "🤝 DHPP" (Profil › Parti) — meter keahlian nasional, bonus undi, kuota calon, program, ucapan Muktamar, peristiwa istilah.
   2. kadPemilihan(p): "🗳️ Pemilihan DHPP" (tab Pemilihan) — garis masa, calon (anda + 2 NPC), kempen, keputusan;
      Ahli PAS (Islam): kad info dilipat (Ketua DHPP Pusat, pemilihan seterusnya, sokong calon).
   ========================================================================== */
(function (W) {
  'use strict';
  var DH = W.MyPolitikDHPP, S = W.MyPolitikSave;
  if (!DH || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function rm(n) { return Number(n || 0).toLocaleString('en'); }
  function nm(t) { return '<span data-i18n-skip>' + esc(t) + '</span>'; }
  function kos(t) { return t.ap + ' AP' + (t.myr ? ' · RM ' + rm(t.myr) : '') + (t.ip ? ' · ' + t.ip + ' IP' : ''); }

  function kad(p) {
    if (!p || p.tamat || p.parti !== 'PAS') { return ''; }
    var r = DH.ringkasan(p); if (!r) { return ''; }
    var C = DH.CONFIG, w = Math.round(Math.min(100, r.ahli / r.sasaran * 100));
    var h = '<section class="card dh-kad" data-jenama-skip><h2 class="card__title">🤝 Dewan Himpunan Pendukung PAS (DHPP)</h2>' +
      '<p class="note"><span>Sayap Ahli Bersekutu bukan Islam (pindaan Perlembagaan PAS, Fasal 10 & 60).</span> ' + (r.namaJawatan ? '<span>Jawatan anda:</span> <b>' + esc(r.namaJawatan) + '</b>' : r.bersekutu ? '<span>Anda belum menyertai DHPP (kad PAS di atas).</span>' : '<span>Anda Ahli PAS biasa; DHPP untuk Ahli Bersekutu.</span>') + '</p>' +
      '<div class="dh-bar" aria-label="Ahli DHPP ' + rm(r.ahli) + '"><i style="width:' + w + '%"></i><b>Ahli: ' + rm(r.ahli) + ' / ' + rm(r.sasaran) + '</b></div>' +
      '<div class="kv"><span>Bonus undi calon PAS (kerusi bukan Bumiputera ≥ ' + C.AHLI.bukanBumi + '%)</span><b class="pos">+' + r.bonus + '%</b></div>' +
      '<div class="kv"><span>Kerusi anda</span><b>' + (r.bonusKerusi ? '+' + r.bonusKerusi + '%' : 'tiada bonus') + '</b></div>' +
      '<div class="kv"><span>Kuota calon PRU DHPP</span><b>' + r.kuotaPL + ' Parlimen / ' + r.kuotaDUN + ' DUN</b></div>' +
      '<p class="note">+' + C.AHLI.bonus + '% setiap ' + rm(C.AHLI.setiap) + ' ahli melebihi ' + rm(C.AHLI.asas) + ' (maks +' + C.AHLI.maks + '%). Ahli melebihi ' + rm(C.AHLI.asas) + ' susut ' + Math.round(C.AHLI.hanyut * 100) + '% sebulan.</p>';
    if (r.peristiwa) {
      var P0 = C.PERISTIWA.pilihan;
      h += '<div class="banner banner--gold dh-ev"><strong>⚠️ Istilah "kafir" dalam ceramah pemimpin PAS</strong><span>Ahli DHPP resah. Pilih tindakan (tamat bulan ini; tiada pilihan = Diam).</span><div class="dh-pil">' +
        Object.keys(P0).map(function (k) { var o = P0[k]; return '<button type="button" class="btn btn--ghost dh-btn" data-dhpp="ev:' + k + '"><b>' + esc(o.nama) + '</b><small>' +
          (o.ahli ? 'Ahli ' + (o.ahli > 0 ? '+' : '−') + rm(Math.abs(o.ahli)) : '') + (o.restu ? (o.ahli ? ' · ' : '') + 'Restu ' + (o.restu > 0 ? '+' : '') + o.restu : '') + (o.maaf ? ' · ' + Math.round(o.maaf * 100) + '% pemimpin memohon maaf' : '') + '</small></button>'; }).join('') + '</div></div>';
    }
    if (r.ucapan) {
      var U0 = C.UCAPAN;
      h += '<div class="banner banner--gold"><strong>🕌 Ucapan DHPP di Muktamar</strong><span>Pilih tema ucapan anda (IP +10).</span><div class="dh-pil">' +
        Object.keys(U0).map(function (k) { var o = U0[k]; return '<button type="button" class="btn btn--ghost dh-btn" data-dhpp="uc:' + k + '"><b>' + o.ikon + ' ' + esc(o.nama) + '</b><small>' +
          (o.ahli ? 'Ahli +' + rm(o.ahli) + ' · ' : '') + (o.pl ? 'Kuota +' + o.pl + ' Parlimen / +' + o.dun + ' DUN · ' : '') + 'Restu ' + (o.restu > 0 ? '+' : '') + o.restu + '</small></button>'; }).join('') + '</div></div>';
    }
    if (r.bersekutu) {
      h += '<p class="dh-h">Program DHPP</p><div class="dh-pil">' + r.program.map(function (t) {
        return '<button type="button" class="btn btn--ghost dh-btn" data-dhpp="pr:' + t.id + '"' + (t.boleh ? '' : ' disabled') + '><b>' + t.ikon + ' ' + esc(t.nama) + '</b><small>' + esc(t.siapa) + ' · ' + kos(t) + ' · ahli +' + rm(t.ahli) +
          (t.akar ? ' · Akar Umbi +' + t.akar : '') + (t.reputasi ? ' · Reputasi +' + t.reputasi : '') + (t.pop ? ' · Populariti PAS +' + t.pop : '') + (t.restu ? ' · Restu +' + t.restu : '') + (t.jeda > 1 ? ' · sekali setiap ' + t.jeda + ' bulan' : '') + '</small>' +
          (t.boleh ? '' : '<small class="dh-sebab">' + esc(t.sebab) + '</small>') + '</button>';
      }).join('') + '</div>';
    }
    return h + '<p class="note">⚠️ Angka keahlian, bonus dan kuota ialah anggaran permainan. Watak NPC fiksyen.</p></section>';
  }

  function garisMasa(r) {
    var B = r.bulan;
    return '<div class="dh-gm">' + [['kawasan', 'Ketua Kawasan'], ['negeri', 'Ketua Negeri'], ['pusat', 'Timbalan & Ketua Pusat (Muktamar)']].map(function (x) {
      return '<span><b>Bulan ' + B[x[0]] + '</b> ' + esc(x[1]) + '</span>';
    }).join('') + '</div>';
  }
  function kadPemilihan(p) {
    if (!p || p.tamat || p.parti !== 'PAS') { return ''; }
    var r = DH.ringkasan(p); if (!r) { return ''; }
    var st = r.struktur, ketua = st.pusat[0], h;
    if (!r.bersekutu) {
      h = '<details class="card dh-kad" data-jenama-skip><summary class="dh-sum">🤝 Pemilihan DHPP · Ketua Pusat: ' + nm(ketua.nama) + '</summary>' +
        '<p class="note">DHPP memilih pemimpinnya sendiri (Ahli Bersekutu). Ketua DHPP Pusat dipilih di Muktamar, bulan ' + r.bulan.pusat + ' tahun pemilihan PAS (seterusnya ' + r.tahunSeterusnya + ').</p>';
      if (r.sokongPusat) { h += '<p class="note">✅ Anda menyokong ' + nm(r.sokongPusat.nama) + '.</p>'; }
      else if (r.tahunPemilihan && !r.sokongSebab) {
        h += '<p class="dh-h">Calon Ketua DHPP Pusat · sokongan anda +' + DH.CONFIG.SOKONG_NPC + '%</p><div class="dh-pil">' + r.calonPusat.map(function (c, i) {
          return '<button type="button" class="btn btn--ghost dh-btn" data-dhpp="sk:' + i + '"><b>🤝 Sokong ' + nm(c.nama) + '</b></button>'; }).join('') + '</div>';
      } else { h += '<p class="note">' + esc(r.sokongSebab) + '</p>'; }
      return h + '</details>';
    }
    h = '<section class="card dh-kad" data-jenama-skip><h2 class="card__title">🗳️ Pemilihan DHPP</h2>';
    if (!r.ahliDewan) { return h + '<p class="note">Sertai DHPP dahulu (tab Profil › Parti, kad PAS).</p></section>'; }
    h += '<div class="kv"><span>Jawatan anda</span><b>' + esc(r.namaJawatan || 'Ahli DHPP') + '</b></div>';
    if (r.calon) {
      var c = r.calon, ks = c.kongsi;
      h += garisMasa(r) + '<p class="dh-h">Calon ' + esc(c.nama) + ' · keputusan bulan ' + c.bulan + '</p><p class="note">Pengundi: ' + esc(c.pengundi) + '</p>' +
        '<div class="dh-calon is-anda"><span><span data-i18n-skip>' + esc(p.nama || '') + '</span> <span>(anda)</span></span><b>' + ks.anda + '%</b></div>' +
        c.npc.map(function (n, i) { return '<div class="dh-calon"><span data-i18n-skip>' + esc(n.nama) + '</span><b>' + ks.npc[i] + '%</b></div>'; }).join('') +
        '<p class="dh-h">Kempen</p><div class="dh-pil">' + c.kempen.map(function (k) {
          var t = k.id === 'lawatan' ? '🤝 Lawatan perwakilan (' + c.lawatan + '/' + k.maks + ')' : '📜 Lancar manifesto DHPP';
          return '<button type="button" class="btn btn--ghost dh-btn" data-dhpp="km:' + k.id + '"' + (k.boleh ? '' : ' disabled') + '><b>' + t + '</b><small>' + kos(k) + ' · sokongan +' + k.skor + '</small>' + (k.boleh ? '' : '<small class="dh-sebab">' + esc(k.sebab) + '</small>') + '</button>';
        }).join('') + '</div>';
    } else if (r.tahunPemilihan) {
      h += garisMasa(r) + (r.pilihan.length ? '<div class="dh-pil">' + r.pilihan.map(function (x) {
        return '<button type="button" class="btn btn--primary dh-btn" data-dhpp="df:' + x.ke + '"' + (x.boleh ? '' : ' disabled') + '><b>🗳️ Bertanding ' + esc(x.nama) + '</b><small>' + x.ip + ' IP · keputusan bulan ' + x.bulan + '</small>' + (x.boleh ? '' : '<small class="dh-sebab">' + esc(x.sebab) + '</small>') + '</button>';
      }).join('') + '</div>' : '<p class="note">Anda sudah Ketua DHPP Pusat.</p>');
    } else {
      h += '<p class="note">Pemilihan DHPP seterusnya: tahun ' + r.tahunSeterusnya + '.</p>' + garisMasa(r);
    }
    if (r.keputusan) {
      var k0 = r.keputusan;
      h += '<p class="dh-h">Keputusan lalu (' + k0.tahun + ')</p><p class="note"><span>' + (k0.menang ? '✅ Menang' : '❌ Kalah') + ' · ' + esc(DH.namaJawatan(k0.ke)) + ' · Anda ' + k0.anda + '%</span>' +
        k0.npc.map(function (n) { return ' · ' + nm(n.nama) + ' ' + n.kongsi + '%'; }).join('') + '</p>';
    }
    h += '<details class="dh-st"><summary>Struktur DHPP</summary>' + st.pusat.map(function (x) { return '<div class="dh-calon' + (x.pemain ? ' is-anda' : '') + '"><span>' + esc(x.jawatan) + '</span><b data-i18n-skip>' + esc(x.nama) + '</b></div>'; }).join('') + '</details>';
    return h + '</section>';
  }

  W.document.addEventListener('click', function (ev) {
    var t = ev.target && ev.target.closest ? ev.target.closest('[data-dhpp-tab]') : null;
    if (t) { if (U().gotoTab) { U().gotoTab(t.getAttribute('data-dhpp-tab')); if (U().render) { U().render(); } W.scrollTo(0, 0); } return; }
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-dhpp]') : null; if (!b || b.disabled) { return; }
    var v = b.getAttribute('data-dhpp').split(':'), k = v[0], id = v[1], r;
    r = k === 'pr' ? DH.program(id) : k === 'df' ? DH.daftar(id) : k === 'km' ? DH.kempen(id) : k === 'uc' ? DH.jawabUcapan(id) : k === 'ev' ? DH.jawabPeristiwa(id) : k === 'sk' ? DH.sokongPusat(Number(id)) : { ok: false, ralat: 'Tidak sah.' };
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.dh-kad{padding:10px 12px}.dh-sum{font-weight:800;cursor:pointer}.dh-h{font-weight:800;font-size:.85rem;margin:10px 0 4px}' +
    '.dh-bar{position:relative;height:22px;border:2px solid var(--border,#111);border-radius:8px;background:#ddd;overflow:hidden;margin:6px 0}' +
    '.dh-bar i{position:absolute;left:0;top:0;bottom:0;background:#0b7a3b}.dh-bar b{position:relative;display:block;text-align:center;font-size:.78rem;line-height:18px;color:#111}' +
    '.dh-pil{display:grid;gap:6px;margin-top:6px}.dh-btn{display:block;text-align:left;white-space:normal;height:auto;padding:6px 8px}.dh-btn small{display:block;font-weight:400;font-size:.74rem}' +
    '.dh-sebab{color:#c0392b}.dh-kad .pos{color:#1b8a4a}.dh-gm{display:flex;flex-wrap:wrap;gap:6px;font-size:.78rem;margin:6px 0}.dh-gm span{border:1px solid var(--border,#999);border-radius:6px;padding:2px 6px}' +
    '.dh-calon{display:flex;justify-content:space-between;border-bottom:1px dashed var(--border,#bbb);padding:3px 0;font-size:.85rem}.dh-calon.is-anda{background:rgba(245,180,0,.18)}' +
    '.dh-st{margin-top:8px}.dh-st summary{cursor:pointer;font-weight:700;font-size:.85rem}';
  W.document.head.appendChild(st);
  W.MyPolitikDHPPUI = { kad: kad, kadPemilihan: kadPemilihan };
})(window);
