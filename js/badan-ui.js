/* ==========================================================================
   Nusa Politik — js/badan-ui.js   (v15.04)
   Kad "🏛️ Badan UMNO" (Tindakan › Parti): kelayakan, 🎓 UMNOSiswa, ✈️ Kelab UMNO Luar Negara, 🕌 Majlis Ulama, 📜 Lantikan Presiden
   (tawaran / jawatan semasa / barisan jika pemain Presiden).
   ========================================================================== */
(function (W) {
  'use strict';
  var BD = W.MyPolitikBadan, S = W.MyPolitikSave;
  if (!BD || !S) { return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  var C = BD.CONFIG, tab = null;

  function kesan(a) {
    var o = [];
    if (a.belia) { o.push('Sokongan Belia +' + a.belia); } if (a.ip) { o.push('IP +' + NusaIP(a.ip)); } if (a.nilai) { o.push('penilaian Pemuda +' + a.nilai); }
    if (a.imej) { o.push('Imej Awam +' + a.imej); } if (a.pengajian) { o.push('pengajian +' + a.pengajian + ' bulan'); } if (a.pengaruh) { o.push('pengaruh kelab +' + a.pengaruh); }
    if (a.lantikan) { o.push('peluang lantikan kerajaan +' + Math.round(a.lantikan * 100) + '%'); } if (a.akar) { o.push('Sokongan Akar Umbi +' + a.akar); } if (a.modal) { o.push('Modal Sosial +' + a.modal); }
    if (a.restu) { o.push('Restu Presiden +' + a.restu); }
    return o.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join(' · ');
  }
  function butangAkt(a) {
    return '<button type="button" class="btn btn--ghost bd-btn" data-badan="a:' + a.kod + ':' + a.id + '"' + (a.boleh ? '' : ' disabled') + '><b><span>' + a.ikon + ' ' + esc(a.nama) + '</span> · <span>' + a.ap + ' AP</span></b><small>' + kesan(a) + '</small>' + (a.boleh ? '' : '<small class="bd-sebab">' + esc(a.sebab) + '</small>') + '</button>';
  }
  function tangga(senarai, aras) { return '<ol class="vt-tangga">' + senarai.map(function (t, i) { return '<li class="' + (i === aras ? 'is-anda' : i < aras ? 'is-lepas' : '') + '"><span>' + esc(t[0]) + '</span>' + (i === aras ? '<small>(anda)</small>' : t[1] ? '<small>' + esc(t[1]) + '</small>' : '') + '</li>'; }).join('') + '</ol>'; }
  function bahagianBadan(r, kod) {
    var x = r.x[kod], b = C.BADAN[kod], h = '', e = r.layak[kod];
    if (!x.ahli) {
      h += '<div class="kv"><span>Kelayakan</span><b class="' + (e ? 'vt-neg' : 'vt-pos') + '">' + (e ? '✗ <span>' + esc(e) + '</span>' : '✓ <span>' + esc(r.nilai[kod]) + '</span>') + '</b></div>';
      if (!e) { h += '<div class="vt-pil"><button type="button" class="btn btn--primary" data-badan="sertai:' + kod + '"><span>Sertai ' + esc(b.nama) + '</span> · <span>1 AP</span></button></div>'; }
      if (kod === 'kuln' && r.x.pernah && r.x.pernah.kuln) { h += '<p class="note">Anda alumni Kelab UMNO Luar Negara: layak ditawarkan Ketua Sekretariat KULN (lantikan Presiden).</p>'; }
      return h;
    }
    if (kod === 'siswa') {
      h += tangga([['Ahli UMNOSiswa', ''], ['Pengerusi UMNOSiswa Kampus', 'dilantik Pemuda Negeri'], ['Presiden UMNOSiswa Malaysia', 'dilantik Ketua Pemuda']], x.jawatan === 'presiden' ? 2 : x.jawatan === 'kampus' ? 1 : 0) +
        '<div class="kv"><span>Penilaian Pemuda</span><b>' + x.nilai + ' / 100</b></div><div class="vt-bar"><i style="width:' + x.nilai + '%"></i></div>' +
        '<p class="note">Tamat apabila tamat pengajian atau melebihi umur ' + C.SISWA.umur + '. Pengerusi Kampus: kekuatan pemilihan Pemuda Cawangan +' + C.SISWA.bonusPemuda + '.</p>';
    } else if (kod === 'kuln') {
      h += tangga([['Ahli Kelab UMNO Luar Negara', ''], ['Pengerusi Kelab UMNO Luar Negara', 'wakil PAU']], x.jawatan === 'kelab' ? 1 : 0) +
        '<div class="kv"><span>Kelab</span><b>' + esc(x.negara || '') + '</b></div><div class="kv"><span>Pengaruh kelab</span><b>' + x.pengaruh + ' / 100</b></div><div class="vt-bar"><i style="width:' + x.pengaruh + '%"></i></div>' +
        '<div class="kv"><span>Executive Apprentice</span><b>' + x.apprentice + '</b></div>';
    } else {
      h += tangga(C.ULAMA.TAHAP.map(function (t) { return [t, '']; }).concat([['Pengerusi Majlis Ulama UMNO', 'lantikan Presiden']]), r.lantikan && r.lantikan.kod === 'ulama' ? 3 : x.tahap) +
        '<div class="kv"><span>Halaqah · Muzakarah</span><b>' + x.halaqah + ' · ' + x.muzakarah + '</b></div>' +
        '<p class="note">Panel Muzakarah selepas ' + C.ULAMA.naik.panel + ' halaqah; Anggota Tertinggi selepas ' + C.ULAMA.naik.tertinggi + ' muzakarah dan IP ' + C.ULAMA.naik.ipTertinggi + '. Panel ke atas: kempen PRU +' + C.ULAMA.bonusKempen + '.</p>';
    }
    return h + '<p class="vt-h">Aktiviti</p><div class="vt-pil">' + r.aktiviti[kod].map(butangAkt).join('') + '</div>';
  }
  function kecil(k) { return '<small><span>Ahli MKT turut hadir</span> · <span>AP +' + C.AP_BULAN + ' sebulan</span> · ' + String(k).split(' · ').map(function (t) { return '<span>' + esc(t) + '</span>'; }).join(' · ') + '</small>'; }
  /** v15.06: syarat badan bebas (Lembaga Disiplin, Jawatankuasa Perlembagaan). */
  function bebasH(r) {
    if (r.layak.lantikan) { return ''; }
    var h = ['disiplin', 'perlembagaan'].filter(function (k) { return r.bebas[k]; }).map(function (k) { var d = C.LANTIKAN[k]; return '<div class="kv"><span>' + d.ikon + ' ' + esc(d.nama) + '</span><b class="vt-neg">✗ <span>' + esc(r.bebas[k]) + '</span></b></div>'; }).join('');
    if (!r.bebas.disiplin && r.diutamakan) { h += '<p class="note">⚖️ Anda calon diutamakan Pengerusi Lembaga Disiplin (veteran / undang-undang / bekas Menteri): peluang tawaran ×2.</p>'; }
    return h;
  }
  function bahagianLantikan(r) {
    var h = '<div class="kv"><span>Restu Presiden</span><b>' + r.restu + ' / 100</b></div>';
    if (r.presiden) {
      h += '<p class="note">Anda Presiden: lantik barisan Jemaah Penasihat, Majlis &amp; Sekretariat. Cekap: kesan jabatan lebih besar (Jabatan Pilihanraya: kempen PRU +' + C.PRESIDEN.cekapKempen + '). Setia: kekuatan mempertahankan jawatan Presiden +' + C.PRESIDEN.setia + ' setiap satu (maks ' + C.PRESIDEN.setiaMaks + ').</p>';
      return h + r.barisan.map(function (j) {
        return '<div class="bd-of"><b>' + j.ikon + ' ' + esc(j.nama) + '</b><div class="vt-pil vt-pil--baris">' + j.calon.map(function (c) {
          return '<button type="button" class="btn ' + (j.pilih === c.jenis ? 'btn--primary' : 'btn--ghost') + ' btn--sm" data-badan="npc:' + j.kod + ':' + c.jenis + '"><span data-i18n-skip>' + esc(c.nama) + '</span> · <span>' + (c.label || (c.jenis === 'cekap' ? 'cekap' : 'setia')) + ' ' + (c.jenis === 'cekap' ? c.cekap : c.setia) + '</span>' + (c.latar ? ' · <span>' + esc(c.latar) + '</span>' : '') + '</button>'; }).join('') + (j.kod === 'disiplin' ? '<p class="note">Bebas: Integriti +' + C.PRESIDEN.disiplinBebas + ' setiap PAU. Setia: kekuatan Presiden +' + C.PRESIDEN.setia + ' tetapi Risiko Etika parti +' + C.PRESIDEN.disiplinSetiaRisiko + ' setiap PAU.</p>' : '') + '</div></div>';
      }).join('');
    }
    if (r.lantikan) {
      var K = C.KES_DISIPLIN, tg = function (n) { return (n >= 0 ? '+' : '') + n; }, kesH = r.kesDisiplin && r.lantikan.kod === 'disiplin' ? '<div class="bd-of bd-kes"><b>⚖️ Kes disiplin pemimpin kanan</b><small><span>Pejabat Presiden meminta pendengaran kes Naib Presiden</span> <span data-i18n-skip>' + esc(r.kesDisiplin.nama) + '</span> <span>ditangguhkan.</span></small>' +
        '<div class="vt-pil vt-pil--baris"><button type="button" class="btn btn--ghost btn--sm" data-badan="kes:tangguh"><span>Tangguh ikut arahan</span></button><button type="button" class="btn btn--primary btn--sm" data-badan="kes:teruskan"><span>Teruskan pendengaran</span></button><button type="button" class="btn btn--ghost btn--sm" data-badan="kes:letak"><span>Letak jawatan sebagai bantahan</span></button></div>' +
        '<small><span>Tangguh: Restu Presiden ' + tg(K.tangguh.restu) + '</span> · <span>Integriti ' + tg(K.tangguh.integriti) + '</span> · <span>Reputasi ' + tg(K.tangguh.reputasi) + '</span></small>' +
        '<small><span>Teruskan: Restu Presiden ' + tg(K.teruskan.restu) + '</span> · <span>Integriti ' + tg(K.teruskan.integriti) + '</span> · <span>Reputasi ' + tg(K.teruskan.reputasi) + '</span></small>' +
        '<small><span>Letak jawatan: Integriti ' + tg(K.letak.integriti) + '</span> · <span>Imej Awam ' + tg(K.letak.imej) + '</span> · <span>Restu Presiden ' + tg(K.letak.restu) + '</span></small></div>' : '';
      return h + '<div class="bd-of"><b>' + r.lantikan.ikon + ' ' + esc(r.lantikan.nama) + '</b>' + kecil(r.lantikan.kesan) + '</div>' + kesH +
        (r.lantikan.bebas ? '<p class="note">' + (r.lantikan.kod === 'disiplin' ? 'Lembaga Disiplin' : 'Jawatankuasa Perlembagaan') + ' bebas daripada jawatan politik aktif. Memegang jawatan kerajaan atau jawatan tertinggi parti akan menamatkan lantikan.</p>' : '') +
        '<p class="note">Rombakan selepas PAU tahun pemilihan. Dilucutkan jika Restu Presiden di bawah ' + C.RESTU.lucut + '.</p><div class="vt-pil vt-pil--baris"><button type="button" class="btn btn--ghost" data-badan="letak">Letak jawatan</button></div>';
    }
    if (r.tawaran.length) {
      return h + bebasH(r) + '<p class="vt-h">Tawaran lantikan Presiden</p>' + r.tawaran.map(function (t) {
        return '<div class="bd-of"><b>' + t.ikon + ' ' + esc(t.nama) + '</b>' + kecil(t.kesan) + '<div class="vt-pil vt-pil--baris"><button type="button" class="btn btn--primary btn--sm" data-badan="terima:' + t.kod + '">Terima</button></div></div>'; }).join('') +
        '<div class="vt-pil vt-pil--baris"><button type="button" class="btn btn--ghost" data-badan="tolak">Tolak semua (Restu ' + C.TAWARAN.tolak + ')</button></div>';
    }
    return h + bebasH(r) + (r.layak.lantikan ? '<div class="kv"><span>Kelayakan</span><b class="vt-neg">✗ <span>' + esc(r.layak.lantikan) + '</span></b></div>' : '<p class="note">Tawaran lantikan dibuat selepas PAU (bulan ' + C.TAWARAN.bulan + '): rombakan pada tahun pemilihan, peluang ' + Math.round(C.TAWARAN.peluangBukanPilihan * 100) + '% pada tahun lain jika tiada jawatan.</p>');
  }

  function kad(p) {
    if (!p || p.tamat || p.parti !== 'UMNO') { return ''; }
    var r = BD.ringkasan(p), x = r.x;
    if (!tab) { tab = x.siswa.ahli ? 'siswa' : x.kuln.ahli ? 'kuln' : x.ulama.ahli ? 'ulama' : (x.lantikan || x.tawaran || r.presiden) ? 'lantikan' : !r.layak.siswa ? 'siswa' : !r.layak.kuln ? 'kuln' : !r.layak.ulama ? 'ulama' : 'lantikan'; }
    var TAB = [['siswa', '🎓 UMNOSiswa'], ['kuln', '✈️ Kelab UMNO Luar Negara'], ['ulama', '🕌 Majlis Ulama'], ['lantikan', '📜 Lantikan Presiden']];
    var ok = function (k) { return k === 'lantikan' ? (!r.layak.lantikan || x.lantikan || x.tawaran) : (x[k].ahli || !r.layak[k]); };
    var h = '<section class="card vt-kad bd-kad"><h2 class="card__title">🏛️ <span>Badan UMNO</span>' + (x.tawaran ? ' <span class="badge badge--gold">Tawaran</span>' : '') + '</h2>' +
      '<p class="note">Badan di luar sayap rasmi: semua jawatan dilantik (bukan pemilihan). Kelayakan ikut profil anda.</p>' +
      TAB.map(function (t) { return '<div class="kv"><span>' + t[1] + '</span><b class="' + (ok(t[0]) ? 'vt-pos' : 'vt-neg') + '">' + (ok(t[0]) ? '✓' : '✗') + '</b></div>'; }).join('') +
      '<div class="bd-seg" role="tablist">' + TAB.map(function (t) { return '<button type="button" role="tab" class="bd-seg__b' + (t[0] === tab ? ' is-on' : '') + '" aria-selected="' + (t[0] === tab) + '" data-badan="tab:' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>';
    h += tab === 'lantikan' ? bahagianLantikan(r) : bahagianBadan(r, tab);
    return h + '<p class="note">⚠️ Syarat, cara lantikan dan angka kesan ialah penyeimbang simulasi. Semua NPC rekaan.</p></section>';
  }

  W.document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-badan]') : null; if (!b || b.disabled) { return; }
    var v = b.getAttribute('data-badan').split(':'), r = null;
    if (v[0] === 'tab') { tab = v[1]; if (U().render) { U().render(); } return; }
    if (v[0] === 'sertai') { r = BD.sertai(v[1]); }
    else if (v[0] === 'a') { r = BD.aktiviti(v[1], v[2]); }
    else if (v[0] === 'terima') { r = BD.terima(v[1]); }
    else if (v[0] === 'tolak') { r = BD.tolak(); }
    else if (v[0] === 'letak') { r = BD.letak(); }
    else if (v[0] === 'npc') { r = BD.lantikNPC(v[1], v[2]); }
    else if (v[0] === 'kes') { r = BD.jawabKes(v[1]); }
    if (!r) { return; }
    if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); }
    if (U().render) { U().render(); }
  });
  var st = W.document.createElement('style');
  st.textContent = '.bd-seg{display:flex;flex-wrap:wrap;gap:4px;margin:8px 0}.bd-seg__b{border:2px solid var(--border,#111);border-radius:999px;padding:3px 10px;font-weight:800;font-size:.74rem;background:var(--bg-elev-1,#fff);color:inherit;cursor:pointer}' +
    '.bd-seg__b.is-on{background:#111;color:#fff}.bd-btn{display:block;text-align:left;white-space:normal;height:auto;padding:6px 8px}.bd-btn b{display:block;line-height:1.3}.bd-btn small{display:block;font-weight:400;font-size:.74rem;line-height:1.35;margin-top:2px}.bd-sebab{color:#c0392b}.bd-kes{background:rgba(192,57,43,.08)}.bd-kes small{margin-top:3px}' +
    '.bd-of{border:2px solid var(--border,#111);border-radius:10px;padding:6px 8px;margin:6px 0;background:rgba(242,183,5,.14)}.bd-of b{display:block}.bd-of small{display:block;font-size:.74rem}' +
    '.badge-badan{display:inline-flex;align-items:center;gap:4px;border:2px solid #111;border-radius:999px;padding:1px 8px;color:#111;font-weight:800;font-size:.72rem;vertical-align:middle}';
  W.document.head.appendChild(st);
  W.MyPolitikBadanUI = { kad: kad };
})(window);
