/* ==========================================================================
   Nusa Politik — js/projek-kawasan-ui.js   (v16.42)
   Kad "Projek Kawasan" di Tindakan › Kawasan. Tindakan data-act="kawasan-projek:*" (js/app.js). Bergantung pada js/projek-kawasan.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var PK = W.MyPolitikProjekKawasan; if (!PK) { return; }
  var pilih = null;
  function esc(s) { return W.NusaUI ? W.NusaUI.esc(s) : String(s); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }
  function ip(n) { return W.NusaIP ? W.NusaIP(n) : n; }
  function btn(act, id, label, boleh, sebab, kelas) { return '<button type="button" class="btn btn--sm' + (kelas ? ' ' + kelas : '') + (boleh ? '' : ' is-off') + '" data-act="' + act + '" data-id="' + esc(id) + '"' + (boleh ? '' : ' disabled title="' + esc(sebab || '') + '"') + '>' + label + '</button> '; }
  function bar(nama, a, b, teks) { var w = Math.round(100 * a / b); return '<div class="kv"><span>' + nama + '</span><b>' + teks + '</b></div><div class="pk-bar" role="img" aria-label="' + w + '%"><i style="width:' + w + '%"></i></div>'; }
  function kad(p) {
    try {
      var r = PK.ringkasan(p); if (!r.ada) { return ''; }
      var h = '<section class="card pk-kad"><h2 class="card__title" style="margin:0 0 4px">🏗️ Projek Kawasan</h2>', a = r.aktif, C = PK.CONFIG;
      if (a) {
        h += '<b>' + a.def.ikon + ' <span>' + esc(a.def.nama) + '</span></b><p class="note" data-i18n-skip>' + esc(a.kerusi) + '</p>' + bar('Dibayar', a.bayar, a.def.kos, rm(a.bayar) + ' / ' + rm(a.def.kos)) + bar('Pembinaan', a.siap, a.def.bulan, a.siap + ' / ' + a.def.bulan + ' <span>bulan</span>');
        if (a.tersekat && a.perlu > 0) { h += '<p class="note">⚠️ <span>Pembinaan menunggu bayaran seterusnya.</span></p>'; }
        h += '<div class="pk-btn">' + (a.perlu > 0 ? btn('kawasan-projek:salur', '', a.bolehSalur > 0 ? '<span>Salurkan</span> ' + rm(a.bolehSalur) : 'Tiada baki peruntukan', a.bolehSalur > 0, '', 'btn--gold') : '') + btn('kawasan-projek:lawat', '', a.sudahLawat ? 'Tapak sudah dilawati' : '👷 Lawat tapak (' + C.LAWAT.ap + ' AP)', a.bolehLawat, 'AP tidak mencukupi.') + '</div>';
        h += '<p class="note" style="font-size:.78rem">Wang yang sudah disalurkan tidak hangus pada Januari. Lawatan tapak mengelakkan kelewatan.</p>';
      } else {
        var k = r.kerusi.filter(function (x) { return x.jenis === pilih; })[0] || r.kerusi[0];
        if (r.kerusi.length > 1) { h += '<div class="pk-btn" role="group" aria-label="Kerusi">' + r.kerusi.map(function (x) { return btn('kawasan-projek:kerusi', x.jenis, x.jenis === 'MP' ? 'Parlimen' : 'DUN', true, '', x === k ? 'btn--gold' : ''); }).join('') + '</div>'; }
        h += '<div class="kv"><span>Kerusi</span><b data-i18n-skip>' + esc(k.nama) + '</b></div><div class="kv"><span>Tambahan sokongan semasa pilihan raya</span><b>+' + k.undi + '%</b></div>';
        r.pilihan(k).forEach(function (d) {
          h += '<div class="pk-baris"><b>' + d.ikon + ' <span>' + esc(d.nama) + '</span></b><p class="note"><span>' + rm(d.kos) + '</span> · <span>' + d.bulan + ' bulan</span> · <span>+' + ip(d.ip) + ' IP</span> · <span>Akar Umbi +' + d.akarUmbi + '</span> · <span>Reputasi +' + d.reputasi + '</span></p>' +
            (d.siap ? '<span class="badge">✅ Siap</span>' : btn('kawasan-projek:mula', d.id + '|' + k.jenis, 'Mula (' + C.AP + ' AP)', !d.sebab, d.sebab) + (d.sebab ? '<small class="note">' + esc(d.sebab) + '</small>' : '')) + '</div>';
        });
        h += '<p class="note" style="font-size:.78rem">Mula dengan sekurang-kurangnya 25% kos. Setiap projek siap menambah 1% sokongan di kerusi itu, maksimum 4%.</p>';
      }
      if (r.siap.length) { h += '<details><summary><b>Projek siap</b> (' + r.siap.length + ')</summary>' + r.siap.slice().reverse().map(function (s) { var d = PK.PROJEK.filter(function (x) { return x.id === s.id; })[0]; return d ? '<div class="kv"><span>' + d.ikon + ' <span>' + esc(d.nama) + '</span></span><b data-i18n-skip>' + esc(s.kerusi) + ' · ' + s.bulan + '/' + s.tahun + '</b></div>' : ''; }).join('') + '</details>'; }
      return h + '</section>';
    } catch (e) { return ''; }
  }
  function tindak(act, id) {
    var x = act.split(':')[1]; if (x === 'kerusi') { pilih = id; return { ok: true }; }
    return x === 'mula' ? PK.mula(id.split('|')[0], id.split('|')[1]) : x === 'salur' ? PK.salur() : PK.lawat();
  }
  W.NusaProjekKawasan_UI = { kad: kad, tindak: tindak };
})(window);
