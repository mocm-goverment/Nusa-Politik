/* ==========================================================================
   Nusa Politik — js/veteran-ui.js   (v15.03)
   Kad "🎖️ Veteran UMNO" (tab Tindakan › Parti: syarat, sertai, tangga jawatan, pengaruh, aktiviti) dan
   kad pemilihan veteran (tab Pemilihan: pencalonan Bahagian / Konvensyen, kempen, rundingan, keputusan).
   ========================================================================== */
(function (W) {
  'use strict';
  var VT = W.MyPolitikVeteran, S = W.MyPolitikSave;
  if (!VT || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function fmt(n) { return Math.round(Number(n) || 0).toLocaleString('en'); }
  var C = VT.CONFIG;

  function kesanTeks(a) {
    if (a.id === 'kebajikan') { return 'Reputasi +' + a.reputasi + ' · Sokongan Akar Umbi +' + a.akar + ' · pengaruh veteran +' + a.pengaruh; }
    if (a.id === 'nasihat') { return 'IP +' + NusaIP(a.ip) + ' · Sokongan Belia +' + a.belia + ' · pengaruh veteran +' + a.pengaruh; }
    if (a.id === 'jentera') { return 'Musim PRU / PRN: sokongan kempen anda +' + a.sokongan + ' (atau Sokongan Akar Umbi +' + a.akar + ', IP +' + NusaIP(a.ip) + ')'; }
    return '';
  }
  function kosTeks(a) { return a.ap + ' AP' + (a.myr ? ' · RM ' + fmt(a.myr) : ''); }

  function kad(p) {
    if (!p || p.tamat || p.parti !== 'UMNO') { return ''; }
    var r = VT.ringkasan(p), x = r.x, h = '<section class="card vt-kad"><h2 class="card__title">' + VT.pingatSVG(16, r.pengerusi) + ' <span>Veteran UMNO</span>' + (r.ahli ? ' · <span data-i18n-skip>' + esc(p.bahagian || '') + '</span>' : '') + '</h2>';
    if (!r.ahli) {
      h += '<p class="note">Kelab bekas pemimpin dan ahli lama UMNO. Bukan sayap rasmi: tiada undi PAU, tetapi ada pemilihan jawatan kelab sendiri.</p>' +
        r.syarat.senarai.map(function (c) { return '<div class="kv"><span>' + esc(c.teks) + '</span><b class="' + (c.ok ? 'vt-pos' : 'vt-neg') + '">' + (c.ok ? '✓' : '✗') + (c.nilai ? ' <span>' + esc(c.nilai) + '</span>' : '') + '</b></div>'; }).join('');
      if (r.syarat.layak) {
        h += '<div class="vt-pil"><button type="button" class="btn btn--primary" data-veteran="sertai">Sertai Veteran UMNO · ' + C.AP_SERTAI + ' AP</button></div>' +
          '<p class="note">Boleh sertai sambil masih memegang jawatan parti. Jawatan Pengerusi Veteran hanya untuk ahli yang tidak memegang jawatan Ketua Bahagian ke atas.</p>';
      }
      return h + '</section>';
    }
    if (r.tanpaJawatanParti) {
      h += '<div class="banner banner--gold"><strong>Anda tiada jawatan parti sekarang.</strong><span>Kekal relevan melalui Veteran UMNO: aktiviti kebajikan, kenyataan media dan pemilihan veteran.</span>' +
        '<div class="vt-pil vt-pil--baris"><button type="button" class="btn btn--ghost" data-veteran="ke-pemilihan">🗳️ Pemilihan Veteran</button><button type="button" class="btn btn--ghost" data-veteran="bersara">Bersara (pilihan selepas politik)</button></div></div>';
    }
    var aras = x.malaysia ? 6 : x.negeri ? 5 : C.TANGGA.indexOf(x.jawatan);
    var tangga = [['Ahli Veteran', ''], [C.JAWATAN.ajk.nama, ''], [C.JAWATAN.setiausaha.nama, ''], [C.JAWATAN.timbalan.nama, ''], [C.JAWATAN.pengerusi.nama, '+ AJK UMNO Bahagian'], [C.NEGERI.nama, '+ Badan Perhubungan'], [C.JAWATAN.malaysia.nama, '+ Ahli MKT Dilantik']];
    h += '<ol class="vt-tangga">' + tangga.map(function (t, i) { return '<li class="' + (i === aras ? 'is-anda' : i < aras ? 'is-lepas' : '') + '"><span>' + esc(t[0]) + '</span>' + (i === aras ? '<small>(anda)</small>' : t[1] ? '<small>' + esc(t[1]) + '</small>' : '') + '</li>'; }).join('') + '</ol>' +
      '<div class="kv"><span>Pengaruh veteran</span><b>' + x.pengaruh + ' / 100</b></div><div class="vt-bar"><i style="width:' + x.pengaruh + '%"></i></div>' +
      '<div class="kv"><span>Restu Presiden</span><b>' + x.restu + ' / 100</b></div>' +
      '<div class="kv"><span>Pemilihan Veteran seterusnya</span><b>' + (r.tahunPilih && r.fasa !== 'selesai' ? '<span>Tahun ini</span> · ' : '<span>' + r.tahunSeterusnya + '</span> · ') + '<span>Bahagian bulan ' + C.BULAN.bahagian + ', Konvensyen bulan ' + C.BULAN.konvensyen + '</span></b></div>' +
      (r.pengerusi ? '<p class="note">Kesan jawatan Pengerusi: AP +' + C.BULANAN.ap + ' sebulan' + (x.malaysia ? ', IP +' + NusaIP(C.BULANAN.ipMalaysia) + ' sebulan' : '') + '.</p>' : '') +
      '<p class="vt-h">Aktiviti</p><div class="vt-pil">';
    r.aktiviti.forEach(function (a) {
      if (a.id === 'media') {
        h += '<div class="vt-akt"><b>' + a.ikon + ' ' + esc(a.nama) + '</b><small>Sekali sebulan · ' + kosTeks(a) + '</small><div class="vt-pil vt-pil--baris">' +
          '<button type="button" class="btn btn--ghost" data-veteran="media:sokong"' + (a.boleh ? '' : ' disabled') + '>Sokong Presiden: Restu +' + C.MEDIA.sokong.restu + '</button>' +
          '<button type="button" class="btn btn--ghost" data-veteran="media:tekan"' + (a.boleh ? '' : ' disabled') + '>Tekan Presiden: pengaruh +' + C.MEDIA.tekan.pengaruh + ', risiko disiplin</button></div>' + (a.boleh ? '' : '<small class="vt-sebab">' + esc(a.sebab) + '</small>') + '</div>';
        return;
      }
      h += '<button type="button" class="btn btn--ghost vt-btn" data-veteran="a:' + a.id + '"' + (a.boleh ? '' : ' disabled') + '><b><span>' + a.ikon + ' ' + esc(a.nama) + '</span> · <span>' + kosTeks(a) + '</span></b><small>' + esc(kesanTeks(a)) + '</small>' +
        (a.boleh ? '' : '<small class="vt-sebab">' + esc(a.sebab) + '</small>') + '</button>';
    });
    return h + '</div><p class="note">⚠️ Syarat, bulan dan angka kesan ialah penyeimbang simulasi.</p></section>';
  }

  function kadPemilihan(p) {
    if (!p || p.tamat || p.parti !== 'UMNO') { return ''; }
    var r = VT.ringkasan(p); if (!r.ahli) { return ''; }
    var h = '<section class="card vt-kad"><h2 class="card__title">' + VT.pingatSVG(16, r.pengerusi) + ' <span>Pemilihan Veteran UMNO</span></h2>' +
      '<p class="note">Enjin pemilihan yang sama seperti sayap: calon, kempen, rundingan dan undi perwakilan. Bahagian: pengundi perwakilan veteran Cawangan (bulan ' + C.BULAN.bahagian + '). Konvensyen Veteran: Pengerusi + 2 wakil setiap Bahagian (bulan ' + C.BULAN.konvensyen + ').</p>';
    if (r.calon) {
      var pl = r.peluang, d = C.JAWATAN[r.calon.kod];
      h += '<div class="kv"><span><b>' + esc(d.nama) + '</b><br><small>Anda vs <span data-i18n-skip>' + esc(r.calon.npc.map(function (n) { return n.nama; }).slice(0, 3).join(', ') || '–') + '</span>' + (r.calon.npc.length > 3 ? ' +' + (r.calon.npc.length - 3) : '') + '</small></span><b>' +
        (pl ? 'Kekuatan ' + pl.kekuatan + ' · peluang ' + pl.peratus + '% (' + esc(pl.label) + ')' : '') + '</b></div>' +
        '<div class="kv"><span>Mata kempen</span><b>' + r.calon.kempen + ' / 100</b></div>' +
        '<div class="kv"><span>Pengundian</span><b>Bulan ' + (r.calon.kod === 'malaysia' ? C.BULAN.konvensyen : C.BULAN.bahagian) + ' · ' + fmt(pl ? pl.pemilih : 0) + ' perwakilan</b></div>' +
        '<div class="vt-pil vt-pil--baris"><button type="button" class="btn btn--primary" data-veteran="kempen">Kempen · ' + C.AP.kempen + ' AP</button>' +
        '<button type="button" class="btn btn--ghost" data-veteran="runding"' + (r.calon.runding || !r.calon.npc.length ? ' disabled' : '') + '>Runding · RM ' + fmt(C.RUNDING.myr) + '</button>' +
        '<button type="button" class="btn btn--ghost" data-veteran="tarik">Tarik balik</button></div>';
    } else if (r.fasa === 'bahagian' || r.fasa === 'konvensyen') {
      h += '<p class="vt-h">' + (r.fasa === 'bahagian' ? 'Pencalonan Bahagian dibuka' : 'Pencalonan Konvensyen Veteran dibuka') + '</p>' +
        r.daftar.filter(function (d) { return r.fasa === 'bahagian' ? d.kod !== 'malaysia' : d.kod === 'malaysia'; }).map(function (d) {
          return '<div class="kv"><span>' + esc(d.nama) + (d.kerusi > 1 ? ' <small>(' + d.kerusi + ' kerusi)</small>' : '') + '<br><small>' + d.calon + ' calon</small>' + (d.boleh ? '' : '<br><small class="vt-sebab">' + esc(d.sebab) + '</small>') + '</span>' +
            '<button type="button" class="btn btn--primary btn--sm" data-veteran="daftar:' + d.kod + '"' + (d.boleh ? '' : ' disabled') + '>Daftar calon · ' + C.AP.daftar + ' AP</button></div>';
        }).join('');
    } else {
      h += '<div class="banner"><strong>Pemilihan Veteran ditutup</strong><span>Pencalonan dibuka pada tahun pemilihan ' + r.tahunSeterusnya + ': Bahagian bulan 1–' + (C.BULAN.bahagian - 1) + ', Konvensyen bulan ' + (C.BULAN.bahagian + 1) + '–' + (C.BULAN.konvensyen - 1) + '.</span></div>';
    }
    var k = r.keputusan;
    if (k && k.jadual) {
      h += '<details class="vt-kep"><summary>Keputusan ' + esc(C.JAWATAN[k.kod].nama) + ' ' + k.tahun + ': ' + (k.menang ? 'menang' : 'kalah') + '</summary>' +
        k.jadual.map(function (j) { return '<div class="kv' + (j.pemain ? ' is-anda' : '') + '"><span data-i18n-skip>' + esc(j.pemain ? p.nama : j.nama) + '</span><b>' + fmt(j.undi) + (j.menang ? ' ✓' : '') + '</b></div>'; }).join('') + '</details>';
    }
    return h + '</section>';
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-veteran]') : null; if (!b || b.disabled) { return; }
    var v = b.getAttribute('data-veteran').split(':'), r = null;
    if (v[0] === 'bersara') { var bs = W.document.getElementById('btn-bersara') || W.document.getElementById('btn-menu-bersara'); if (bs) { bs.click(); } return; }
    if (v[0] === 'ke-pemilihan') { if (U().gotoTab) { U().gotoTab('pemilihan'); } return; }
    if (v[0] === 'sertai') { r = VT.sertai(); }
    else if (v[0] === 'a') { r = VT.aktiviti(v[1]); }
    else if (v[0] === 'media') { r = VT.aktiviti('media', { arah: v[1] }); }
    else if (v[0] === 'daftar') { r = VT.daftar(v[1]); }
    else if (v[0] === 'kempen') { r = VT.kempen(); }
    else if (v[0] === 'runding') { r = VT.runding(); }
    else if (v[0] === 'tarik') { r = VT.tarikBalik(); }
    if (!r) { return; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.vt-kad{padding:10px 12px}.vt-kad .card__title{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.vt-h{font-weight:800;font-size:.85rem;margin:10px 0 4px}.vt-pos{color:#1b8a4a}.vt-neg{color:#c0392b}' +
    '.vt-bar{height:10px;border:2px solid var(--border,#111);border-radius:6px;background:#ddd;overflow:hidden;margin:4px 0}.vt-bar i{display:block;height:100%;background:#7B1E2B}' +
    '.vt-tangga{list-style:none;padding:0;margin:6px 0;display:grid;gap:4px}.vt-tangga li{display:flex;justify-content:space-between;gap:8px;border:2px solid var(--border,#111);border-radius:8px;padding:4px 8px;font-size:.8rem}' +
    '.vt-tangga li small{opacity:.75}.vt-tangga li.is-anda{background:rgba(242,183,5,.18);border-color:#C8102E;font-weight:800}.vt-tangga li.is-lepas{opacity:.6}' +
    '.vt-pil{display:grid;gap:6px}.vt-pil--baris{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.vt-btn{display:block;text-align:left;white-space:normal;height:auto;padding:6px 8px}.vt-btn b{display:block;line-height:1.3}.vt-btn small,.vt-akt small{display:block;font-weight:400;font-size:.74rem;line-height:1.35;margin-top:2px}' +
    '.vt-akt{border:2px solid var(--border,#111);border-radius:10px;padding:6px 8px}.vt-sebab{color:#c0392b}.vt-kep{margin-top:8px}.vt-kep .is-anda{font-weight:800}' +
    '.badge-veteran{display:inline-flex;align-items:center;gap:4px;border:2px solid #111;border-radius:999px;padding:1px 8px 1px 3px;background:#FFF4C2;color:#111;font-weight:800;font-size:.72rem;vertical-align:middle}' +
    '.badge-office--veteran{background:#7B1E2B!important;color:#fff!important}.vt-pingat{flex:none;vertical-align:middle}';
  W.document.head.appendChild(st);
  W.MyPolitikVeteranUI = { kad: kad, kadPemilihan: kadPemilihan };
})(window);
