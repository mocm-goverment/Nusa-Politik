/* ==========================================================================
   Nusa Politik — js/glc-ui.js   (v8.19)
   Kad "Jawatan GLC" di tab Tindakan. Bergantung pada js/glc.js dan W.NusaUI (esc).
   ========================================================================== */
(function (W) {
  'use strict';
  var GL = W.MyPolitikGLC;
  if (!GL) { return; }
  function esc(s) { return W.NusaUI ? W.NusaUI.esc(s) : String(s); }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('ms-MY'); }
  function bar(label, nilai, bahaya) {
    nilai = Math.max(0, Math.min(100, Math.round(nilai)));
    return '<div class="loy__row"><div class="loy__label"><span>' + esc(label) + '</span><b>' + nilai + '%</b></div><div class="progress progress--sm' + (bahaya ? ' progress--danger' : '') + '" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + nilai + '"><div class="progress__bar" style="width:' + nilai + '%"></div></div></div>';
  }
  var pilih = null;
  function sp(t) { return '<span>' + esc(t) + '</span>'; }
  function kad(p) {
    try {
      var r = GL.ringkasan(p), j = r.jawatan; if (p.tamat || (!j && !r.lobi)) { return ''; }
      var h = '<section class="card"><h2 class="card__title" style="margin:0 0 4px">🏢 Jawatan GLC</h2><p class="note" style="font-size:.78rem">Nama syarikat ialah rekaan. Simulasi permainan.</p>';
      if (j) {
        h += '<div class="kv"><span>Jawatan</span><b>' + esc(j.nama) + '</b></div><div class="kv"><span>Ganjaran bulanan</span><b>' + esc(rm(j.gaji)) + '</b></div><div class="kv"><span>IP sebulan</span><b>+' + j.ip + '</b></div><div class="kv"><span>Baki tempoh</span><b>' + r.bulanBaki + ' bulan</b></div>';
        h += bar('Risiko Konflik Kepentingan', r.konflik, r.konflik >= 60) + (W.MyPolitikSPRM ? bar('Risiko SPRM', W.MyPolitikSPRM.risiko(p), W.MyPolitikSPRM.risiko(p) >= 60) : '');   // v14.47: meter tunggal
        if (r.bolehBaharui) { h += '<button type="button" class="btn btn--sm" data-act="glc-baharui" style="margin-top:8px">Perbaharui 3 tahun (' + esc(rm(r.kosBaharui)) + ')</button>'; }
        return h + '<p class="note" style="font-size:.78rem">Boleh bersama jawatan parti dan kerusi ADUN/MP. Tamat jika anda dilantik ke jawatan Menteri atau EXCO. Audit SPRM boleh melepaskan jawatan ini jika Risiko Konflik Kepentingan 60+.</p></section>';
      }
      if (r.terhalang) { return h + '<p class="note">Anda memegang jawatan kerajaan. Jawatan GLC tidak boleh bersama jawatan Menteri atau EXCO.</p></section>'; }
      h += '<p class="note" style="font-size:.8rem"><span>' + (r.lobi.jenis === 'bebas' ? 'Lantikan untuk wakil rakyat Bebas.' : r.lobi.jenis === 'kalah' ? 'Tawaran jawatan GLC untuk calon yang tidak berjaya.' : 'Parti membentuk kerajaan: lobi jawatan GLC dibuka.') + '</span>' + ' <span>Baki percubaan: ' + r.lobi.baki + '.</span> <span>Gagal: separuh kos hilang.</span></p>';
      var sah = GL.SYARIKAT.some(function (s) { return s.id === pilih; });
      if (!sah) { pilih = null; }
      GL.SYARIKAT.forEach(function (s) {
        var ps = r.senarai.filter(function (x) { return x.id.indexOf(s.id + '_') === 0; }); if (!ps.length) { return; }
        var tertinggi = ps.reduce(function (a, x) { return x.ip > a.ip ? x : a; }, ps[0]);
        h += '<div style="margin:8px 0"><b>' + esc(s.ikon) + ' ' + sp(s.sektor) + '</b> <span class="note">' + esc(s.nama) + '</span><div class="note" style="font-size:.78rem;margin:2px 0 4px">' + ps.length + ' jawatan, ' + esc(tertinggi.tahapNama) + ' dari IP ' + tertinggi.ip + '</div>' +
          '<button type="button" class="btn btn--sm' + (pilih === s.id ? ' btn--gold' : '') + '" data-act="glc-syarikat" data-id="' + esc(s.id) + '">' + (pilih === s.id ? 'Dipilih' : 'Pilih sektor') + '</button></div>';
      });
      h += '<p class="note" style="font-size:.78rem">Tempoh 3 tahun. Setiap bulan: Risiko Konflik Kepentingan +2 dan Risiko SPRM +2. Lobi kekal terbuka sehingga pilihan raya berikutnya.</p></section>';
      if (pilih) {
        var sy = GL.SYARIKAT.filter(function (s) { return s.id === pilih; })[0];
        h += '<section class="card"><h2 class="card__title" style="margin:0 0 4px">' + esc(sy.ikon) + ' ' + esc(sy.nama) + '</h2><p class="note" style="font-size:.78rem">' + sp(sy.sektor) + '</p>';
        r.senarai.filter(function (x) { return x.id.indexOf(pilih + '_') === 0; }).forEach(function (x) {
          h += '<div style="margin:8px 0"><b>' + esc(x.tahapNama) + '</b><div class="note" style="font-size:.78rem;margin:2px 0 4px">Kos IP ' + x.ip + ' dan ' + esc(rm(x.myr)) + ', peluang ' + x.peluang + '%, ganjaran ' + esc(rm(x.gaji)) + ' dan +' + x.ipBulan + ' IP sebulan' + (x.reputasi ? ', ' + sp('reputasi +' + x.reputasi) : '') + (x.akarUmbi ? ', ' + sp('akar umbi +' + x.akarUmbi) : '') + '</div>' +
            '<button type="button" class="btn btn--sm' + (x.boleh ? '' : ' is-off') + '" data-act="glc-lobi" data-id="' + esc(x.id) + '"' + (x.boleh ? '' : ' disabled title="' + esc(x.sebab) + '"') + '>Lobi</button></div>';
        });
        h += '<button type="button" class="btn btn--sm" data-act="glc-kembali">Kembali</button></section>';
      }
      return h;
    } catch (e) { return ''; }
  }
  W.NusaGLC_UI = { kad: kad, pilih: function (id) { pilih = id || null; } };
})(window);
