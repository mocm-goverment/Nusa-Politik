/* ==========================================================================
   Nusa Politik — js/profesional-ui.js   (v16.49, mockup v16-pendidikan-kerjaya dipersetujui; peringkat 1)
   Panel sebelum politik: pengajian (kursus, universiti, bayaran), kampus, mencari kerja, kerja semasa, masuk politik. Logik: js/profesional.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikProfesional, S = W.MyPolitikSave; if (!M || !S) { return; } var C = M.CONFIG, plh = { kursus: null, uni: null, bayar: 'pinjaman', sek: 'awam' }, sibuk = false;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function rm(n) { return 'RM ' + Math.round(Number(n) || 0).toLocaleString('en'); }
  function t(s) { return '<span>' + s + '</span>'; }
  function sk(s) { return '<span data-i18n-skip>' + esc(s) + '</span>'; }
  function kv(a, b, k) { return '<div class="kv"><span>' + a + '</span><b' + (k ? ' class="' + k + '"' : '') + '>' + b + '</b></div>'; }
  function meter(n, l, v) { return '<div class="pfk-m"><div><span>' + l + '</span><b data-i18n-skip>' + v + '</b></div><i role="img" aria-label="' + esc(l) + ' ' + v + '"><u style="width:' + Math.max(0, Math.min(100, n)) + '%"></u></i></div>'; }
  function opsi(a, on, ik, nm, sb, kn, mati) { return '<button type="button" class="pfk-o" data-pfk="' + a + '"' + (on == null ? '' : ' aria-pressed="' + !!on + '"') + (mati ? ' disabled' : '') + '><i aria-hidden="true">' + ik + '</i><span class="pfk-t"><b>' + nm + '</b>' + (sb ? '<small>' + sb + '</small>' : '') + '</span>' + (kn ? '<em>' + kn + '</em>' : '') + '</button>'; }
  function kad(tj, isi, kls) { return '<section class="card pfk ' + (kls || '') + '"><h2 class="card__title">' + tj + '</h2>' + isi + '</section>'; }
  function dana(n) { return n >= 1000 ? 'RM ' + (Math.round(n / 100) / 10) + 'k' : rm(n); }

  /* ---------- kepala ---------- */
  function atas(p, x) {
    return kad(t(x.gelaran), kv('Dana', rm(p.myr)) + (x.hutang ? kv('Pinjaman pendidikan', rm(x.hutang), 'neg') : '') + meter(x.kenalan, 'Rangkaian kenalan', x.kenalan) + meter(Number(p.stress) || 0, 'Stres', Math.round(Number(p.stress) || 0)) + (x.pengalaman ? kv('Pengalaman', tahunS(x.pengalaman).trim()) : '') +
      x.akademik.map(function (a) { var k = M.cariK(a.kursus), u = M.cariU(a.uni); return '<div class="kv"><span>🎓 ' + t(M.TAHAP[a.tahap]) + ' ' + t(k.nama) + ' · ' + sk(u.nama) + '</span><b data-i18n-skip>' + a.pngk.toFixed(2) + '</b></div>'; }).join(''));
  }
  /* ---------- pilih pengajian ---------- */
  function mohon(p, x) {
    var th = x.seterusnya, k0 = x.akademik.length ? x.akademik[x.akademik.length - 1].kursus : null; if (!th) { return ''; } if (k0) { plh.kursus = k0; } var k = plh.kursus ? M.cariK(plh.kursus) : null, L = k ? M.universiti(p, k.kod, th).filter(function (u) { return u.sek === plh.sek; }) : [];
    var u = L.filter(function (z) { return z.kod === plh.uni; })[0], h = kv(x.akademik.length ? 'PNGK ijazah terakhir' : 'Keputusan pra-universiti', '<span data-i18n-skip>' + x.pngkMasuk.toFixed(2) + '</span>');
    if (!k0) { h += '<h3>Pilih kursus</h3>' + (k ? opsi('kursus:', true, k.ikon, k.nama, t(k.tahun + ' tahun') + ' · ' + t(k.kerja), 'Tukar') : '<div class="pfk-g">' + M.KURSUS.map(function (z) { return opsi('kursus:' + z.kod, null, z.ikon, z.nama, t(z.tahun + ' tahun') + ' · ' + t(z.kerja), dana(z.yuran)); }).join('') + '</div>'); }
    if (k) {
      h += '<h3>Pilih universiti</h3><div class="pfk-s" role="group" aria-label="Jenis universiti">' + [['awam', '🏛️ Awam'], ['swasta', '🏢 Swasta'], ['luar', '✈️ Luar negara']].map(function (z) { return '<button type="button" class="btn btn--sm" data-pfk="sek:' + z[0] + '" aria-pressed="' + (plh.sek === z[0]) + '">' + z[1] + '</button>'; }).join('') + '</div>' +
        (L.length ? L.map(function (z) { return opsi('uni:' + z.kod, plh.uni === z.kod, z.ikon, sk(z.nama), z.sebab ? '🔒 ' + t(z.sebab) : t('PNGK ' + z.min.toFixed(1)) + ' · ' + t(z.sem + ' semester') + ' · <span data-i18n-skip>' + '★★★★★'.slice(0, z.prestij) + '</span>', dana(z.yuran), !!z.sebab); }).join('') : '<p class="note">Kursus ini tidak ditawarkan di sini.</p>');
    }
    if (u) {
      var bs = M.bolehBiasiswa(x, u), e = M.semakDaftar(p, k.kod, u.kod, plh.bayar);
      h += '<h3>Cara bayar</h3>' + opsi('bayar:biasiswa', plh.bayar === 'biasiswa', '🏅', 'Biasiswa', bs ? 'Yuran percuma dan elaun. Kekalkan PNGK 3.0.' : '🔒 ' + t('Perlu PNGK ' + (u.sek === 'luar' ? C.BIASISWA.luar : C.BIASISWA.min)), '', !bs) + opsi('bayar:pinjaman', plh.bayar === 'pinjaman', '🏦', 'Pinjaman', 'Bayar balik 10% gaji selepas bekerja', '') + opsi('bayar:sendiri', plh.bayar === 'sendiri', '💵', 'Bayar sendiri', t(rm(u.yuran / u.sem) + ' setiap semester'), '') +
        (e ? '<p class="note">🔒 ' + t(esc(e)) + '</p>' : '') + '<button type="button" class="btn btn--gold btn--block" data-pfk="daftar"' + (e ? ' disabled' : '') + '>🎓 Daftar pengajian</button>';
    }
    return kad(x.akademik.length ? '📘 ' + t('Sambung ' + M.TAHAP[th]) : '🎓 ' + t('Mohon universiti'), h);
  }
  /* ---------- profesional: ijazah yang sudah ada ---------- */
  function pilihIjazah(p) {
    var k = plh.kursus ? M.cariK(plh.kursus) : null, h = '<p class="note">Anda baru menamatkan ijazah. Pilih kursus dan universiti anda.</p>' + (k ? opsi('kursus:', true, k.ikon, k.nama, t(k.kerja), 'Tukar') : '<div class="pfk-g">' + M.KURSUS.map(function (z) { return opsi('kursus:' + z.kod, null, z.ikon, z.nama, t(z.kerja)); }).join('') + '</div>');
    if (k) { h += '<h3>Universiti</h3><div class="pfk-g">' + M.universiti(p, k.kod, 'ijazah').filter(function (u) { return u.sek !== 'luar' && u.sebab !== 'Bumiputera sahaja'; }).map(function (u) { return opsi('ij:' + u.kod, null, u.ikon, sk(u.nama), '<span data-i18n-skip>' + '★★★★★'.slice(0, u.prestij) + '</span>'); }).join('') + '</div>'; } return kad('🎓 ' + t('Apakah ijazah anda?'), h);
  }
  function tindakan(x) { return x.tindakan.length ? '<h3>Guna AP giliran ini</h3>' + x.tindakan.map(function (z) { return opsi('buat:' + z.id, null, z.ikon, z.nama, z.sebab && !/^AP/.test(z.sebab) ? '🔒 ' + t(z.sebab) : t(z.kesan), z.ap + ' AP', !!z.sebab); }).join('') : ''; }
  function kampus(p, x) {
    var b = x.belajar, i = x.info, g = x.pngkKini, sem = t('Semester ' + b.sem) + ' <small class="pfk-k" data-i18n-skip>' + b.sem + ' / ' + b.jum + '</small>', isi = '<p class="note">' + i.ikon + ' ' + t(i.tahap) + ' ' + t(i.kursus) + ' · ' + sk(i.uni) + '</p>' + (g == null ? kv('PNGK', 'Belum ada') : meter(g / 4 * 100, 'PNGK', g.toFixed(2))) +
      kv('Bahagian semester', '<span data-i18n-skip>' + (b.separuh + 1) + ' / ' + x.tempo.bahagian + '</span>') + kv('Ulang kaji semester ini', b.studi + ' kali') + kv('Yuran', b.bayar === 'biasiswa' ? 'Biasiswa' : b.bayar === 'pinjaman' ? 'Pinjaman' : 'Bayar sendiri') + tindakan(x) + '<button type="button" class="btn btn--ghost btn--sm" data-pfk="berhenti" style="margin-top:10px">Berhenti belajar</button>';
    return x.kampus && W.NusaKampusUI ? W.NusaKampusUI.kad(p, x, '<h3>' + sem + '</h3>' + isi) : kad('📚 ' + sem, isi);   // v16.53: kehidupan kampus Sarjana Muda
  }
  function kerja(p, x) {
    var k = x.kerjaInfo; return kad('💼 ' + t(k.nama) + ' <small class="pfk-k">' + (k.sektor === 'awam' ? 'Sektor awam' : 'Sektor swasta') + '</small>', kv('Gaji kasar', rm(k.gaji)) + kv('Simpanan selepas sara hidup', '+' + rm(k.bersih) + ' <small>sebulan</small>', 'pos') + meter(k.prestasi, 'Prestasi kerja', k.prestasi + '%') + kv('Tempoh berkhidmat', k.bulan + ' bulan') +
      '<p class="note">' + (k.sektor === 'awam' ? 'Stabil. Kenaikan gaji sehingga 4.5% setahun.' : 'Prestasi tinggi menaikkan gaji lebih cepat. Prestasi bawah 30% berisiko diberhentikan.') + '</p>' + tindakan(x) + '<button type="button" class="btn btn--ghost btn--sm" data-pfk="letak" style="margin-top:10px">Letak jawatan</button>');
  }
  /* ---------- v16.52: tangga kerjaya ---------- */
  function tahunS(b) { return ((b >= 12 ? Math.floor(b / 12) + ' tahun ' : '') + (b % 12 ? b % 12 + ' bulan' : '')).trim(); }
  function tangga(x) {
    var g = x.tangga; if (!g) { return ''; } var n = g.naik, k = g.tukar;
    var h = '<ol class="pfk-tg">' + g.senarai.slice().reverse().map(function (z) { return '<li class="is-' + z.keadaan + '"><i aria-hidden="true">' + (z.keadaan === 'siap' ? '✓' : z.aras + 1) + '</i><span class="pfk-t"><b>' + z.nama + '</b><small>' + (z.keadaan === 'kini' ? 'Jawatan sekarang' : z.keadaan === 'siap' ? 'Selesai' : t(z.bulan / 12 + ' tahun pengalaman') + (z.sarjana ? ' · ' + t('Ijazah Sarjana') : '')) + '</small></span><em>' + (z.keadaan === 'kini' ? rm(x.kerja.gaji) : z.gaji ? dana(z.gaji) : '') + '</em></li>'; }).join('') + '</ol>';
    if (n) {
      h += '<h3>' + t('Kenaikan ke') + ' ' + t(n.nama) + '</h3>' + n.syarat.map(function (q) { return kv((q.lulus ? '✅ ' : '⬜ ') + t(q.nama), q.kod === 'sarjana' ? (q.lulus ? 'Ada' : 'Belum ada') : q.kod === 'bulan' ? t(tahunS(q.kini) || '0 bulan') + ' / ' + t(tahunS(q.perlu)) : '<span data-i18n-skip>' + q.kini + ' / ' + q.perlu + '</span>'); }).join('') +
        opsi('naik', null, '⬆️', 'Mohon naik pangkat', n.sebab ? '🔒 ' + t(n.sebab) : t('Peluang ' + n.peluang + '%') + ' · ' + t('Gaji ' + rm(n.gaji)), C.PANGKAT.ap + ' AP', !!n.sebab);
    } else { h += '<p class="note">🏆 ' + t('Anda berada di puncak tangga kerjaya ini.') + '</p>'; }
    if (k) { h += opsi('tukar', null, '🔁', 'Tukar syarikat', k.sebab ? '🔒 ' + t(k.sebab) : t('Gaji baharu ' + rm(k.gaji)) + ' · ' + t('prestasi mula semula'), C.TUKAR.ap + ' AP', !!k.sebab); }
    return kad('🪜 ' + (g.syarikat ? sk(g.syarikat) : t('Tangga kerjaya')), h);
  }
  function jemputan(x) {
    var j = x.jemputan; if (!j) { return ''; } return '<section class="card pfk pfk-j" data-jenama-skip><h2 class="card__title">🤝 ' + t('Jemputan parti') + '</h2><p><b data-i18n-skip>' + esc(j.nama) + '</b></p><p class="note"><span>"Kami perlukan orang seperti anda."</span> <span>Ketua Bahagian setempat</span></p>' +
      opsi('jemput:biasa', null, '🏛️', 'Sertai sebagai ahli biasa', j.sebab ? '🔒 ' + t(j.sebab) : 'Mula dari cawangan', 'Selamat', !!j.sebab) + opsi('jemput:calon', null, '🪂', 'Terus bertanding sebagai calon', j.sebabCalon ? '🔒 ' + t(j.sebabCalon) : 'Dicalonkan dalam pilihan raya pertama', 'Akar umbi −' + C.JEMPUT.akar, !!j.sebabCalon) +
      (j.awam ? '<p class="note">⚠️ ' + t('Penjawat awam mesti meletak jawatan dahulu.') + '</p>' : '') + '<button type="button" class="btn btn--ghost btn--sm" data-pfk="jemput:tolak" style="margin-top:10px">Tolak jemputan</button></section>';
  }
  function cari(p, x) {
    var L = M.jawatan(p); if (!L.length) { return ''; } var isi = '<p class="note">Setiap temu duga menggunakan 1 AP. Peluang ikut PNGK, pengalaman dan kenalan.</p>' + L.map(function (j) { var e = j.sebab || (p.ap < 1 ? 'AP tidak mencukupi.' : ''); return opsi('mohon:' + j.id + ':' + j.sektor, null, j.ikon, j.nama, t(j.sektor === 'awam' ? 'Awam' : 'Swasta') + ' · ' + (e ? '🔒 ' + t(e) : t('Peluang ' + j.peluang + '%')), rm(j.gaji), !!e); }).join('');
    return x.kerja ? '<details class="card pfk"><summary><b>🔎 ' + t('Cari kerja lain') + '</b></summary>' + isi + '</details>' : kad('🔎 ' + t('Jawatan kosong'), isi);
  }
  function politik(p, x) {
    var aw = x.kerja && x.kerja.sektor === 'awam'; return kad('🗳️ ' + t('Masuk politik'), '<p class="note">Bila-bila masa anda bersedia. Pengalaman, ijazah dan kenalan memberi Reputasi dan IP permulaan.</p>' + (aw ? '<p class="note">⚠️ ' + t('Penjawat awam mesti meletak jawatan dahulu.') + '</p>' : '') + (x.politik ? '<p class="note">🔒 ' + t(esc(x.politik)) + '</p>' : '') + '<button type="button" class="btn btn--primary btn--block" data-pfk="politik"' + (x.politik ? ' disabled' : '') + '>Mulakan kerjaya politik</button>');
  }
  function panel(p, id) {
    var x = M.keadaan(p); if (!x) { return ''; }
    if (id !== 'tindakan') { return kad('🔒 ' + t('Belum dibuka'), '<p class="note">Bahagian ini dibuka selepas anda memulakan kerjaya politik.</p><button type="button" class="btn btn--gold btn--sm" data-pfk="tab">🎓 ' + t('Pengajian dan kerjaya') + '</button>'); }
    if (x.pilih) { return atas(p, x) + pilihIjazah(p); }
    return '<div class="pfk-w">' + jemputan(x) + atas(p, x) + (x.fasa === 'belajar' ? kampus(p, x) : x.fasa === 'kerja' ? kerja(p, x) + tangga(x) : x.akademik.length ? '' : mohon(p, x)) + (x.fasa === 'belajar' ? '' : cari(p, x)) + (x.fasa === 'rehat' && x.akademik.length ? mohon(p, x) : '') + (x.fasa === 'rehat' ? kad('⏳ ' + t('Giliran ini'), tindakan(x)) : '') + politik(p, x) + '</div>';
  }
  function lapor(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? (r.jaya === false ? 'info' : 'ok') : 'ralat'); } if (U().render) { U().render(); } }
  async function maju() {
    if (sibuk) { return; } var p = S.loadPlayer(), x = M.keadaan(p); if ((x.fasa === 'belajar' || x.fasa === 'kerja') && p.ap >= 3) { var ya = await U().modal({ tajuk: 'Teruskan ke giliran seterusnya?', isi: '<p>' + t('Anda masih ada ' + p.ap + ' AP. AP tidak dibawa ke giliran seterusnya.') + '</p>', butang: [{ label: 'Kembali', nilai: false }, { label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }); if (!ya) { return; } }
    sibuk = true; var r; try { r = M.maju(); } finally { sibuk = false; } if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } if (!r.ok) { lapor(r); return; } if (U().render) { U().render(); } if (r.tamat) { return; }
    var tm = (r.peristiwa || []).filter(function (z) { return z.jenis === 'pro_tamat'; })[0]; if (tm) { try { W.MyPolitikSFX.sorak(); } catch (e) { /* tiada bunyi */ } }
    if (tm && tm.grad && W.NusaGelaran3D && W.NusaGelaran3D.konvo) { try { if (await W.NusaGelaran3D.konvo(tm.grad)) { r.peristiwa = r.peristiwa.filter(function (z) { return z !== tm; }); tm = null; } } catch (e) { /* modal biasa */ } }   // v16.53 (baris 165)
    if ((r.peristiwa || []).length) { await U().modal({ tajuk: tm ? '🎓 Majlis konvokesyen' : '🗓️ ' + (r.bulan === 2 ? 'Dua bulan berlalu' : 'Tiga bulan berlalu'), isi: r.peristiwa.map(function (z) { return '<p>' + t(esc(z.mesej)) + '</p>'; }).join(''), butang: [{ label: 'Teruskan', nilai: true, kelas: 'btn--gold' }] }); }
    else if (U().toast) { U().toast((r.bulan === 2 ? 'Dua' : 'Tiga') + ' bulan berlalu. Dana ' + (r.dana < 0 ? '−' : '+') + 'RM ' + Math.abs(r.dana).toLocaleString('en') + '.', 'ok'); }
  }
  D.addEventListener('click', async function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pfk]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-pfk').split(':'), R = function () { if (U().render) { U().render(); } };
    if (a[0] === 'tab') { U().gotoTab('tindakan'); } else if (a[0] === 'kursus') { plh.kursus = a[1] || null; plh.uni = null; R(); } else if (a[0] === 'sek') { plh.sek = a[1]; plh.uni = null; R(); } else if (a[0] === 'uni') { plh.uni = a[1]; if (plh.bayar === 'biasiswa') { plh.bayar = 'pinjaman'; } R(); } else if (a[0] === 'bayar') { plh.bayar = a[1]; R(); }
    else if (a[0] === 'daftar') { lapor(M.daftar(plh.kursus, plh.uni, plh.bayar)); } else if (a[0] === 'ij') { lapor(M.pilihIjazah(plh.kursus, a[1])); } else if (a[0] === 'buat') { lapor(M.tindak(a[1])); } else if (a[0] === 'mohon') { lapor(M.mohonKerja(a[1], a[2])); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } }
    else if (a[0] === 'naik' || a[0] === 'tukar') { lapor(a[0] === 'naik' ? M.naikPangkat() : M.tukarSyarikat()); if (W.MyPolitikUndo && W.MyPolitikUndo.rawak) { W.MyPolitikUndo.rawak(); } }
    else if (a[0] === 'jemput') {
      if (a[1] === 'tolak') { lapor(M.tolakJemputan()); return; }
      var jy = await U().modal({ tajuk: '🤝 Terima jemputan?', isi: '<p>' + t('Kehidupan sebelum politik tamat selepas anda memilih cawangan. Selepas ini satu giliran ialah sebulan.') + '</p>', butang: [{ label: 'Belum lagi', nilai: false }, { label: 'Ya, saya bersedia', nilai: true, kelas: 'btn--gold' }] }); if (!jy) { return; }
      var jr = M.terimaJemputan(a[1]); if (jr.ok) { W.location.assign(jr.url); } else { lapor(jr); }
    }
    else if (a[0] === 'letak' || a[0] === 'berhenti') { var y = await U().modal({ tajuk: a[0] === 'letak' ? 'Letak jawatan?' : 'Berhenti belajar?', isi: '<p>' + (a[0] === 'letak' ? 'Gaji anda berhenti serta-merta.' : 'Semester yang sudah siap tidak dikira jika anda mendaftar semula.') + '</p>', butang: [{ label: 'Batal', nilai: false }, { label: 'Ya, teruskan', nilai: true, kelas: 'btn--danger' }] }); if (y) { lapor(a[0] === 'letak' ? M.letak() : M.berhenti()); } }
    else if (a[0] === 'politik') { var z = await U().modal({ tajuk: '🗳️ Mulakan kerjaya politik?', isi: '<p>Anda tidak boleh kembali ke mod pengajian dan kerjaya. Selepas ini satu giliran ialah sebulan.</p>', butang: [{ label: 'Belum lagi', nilai: false }, { label: 'Ya, saya bersedia', nilai: true, kelas: 'btn--gold' }] }); if (z) { var q = M.masukPolitik(); lapor(q); if (q.ok && U().gotoTab) { U().gotoTab('profil'); if (U().subProfil) { U().subProfil('kerjaya'); } } } }
  });
  var st = D.createElement('style'); st.textContent = '.pfk-w{display:grid;gap:12px}.pfk-w>*{margin:0}.pfk h3{font-size:.95rem;font-weight:800;margin:14px 0 6px}.pfk .card__title{margin:0 0 6px}.pfk-k{float:right;font-weight:700;font-size:.8rem}.pfk-m{margin:8px 0}.pfk-m>div{display:flex;justify-content:space-between;font-size:.9rem}.pfk-m>i{display:block;height:11px;border:2px solid var(--border,#111);border-radius:7px;overflow:hidden;background:rgba(127,127,127,.18)}.pfk-m u{display:block;height:100%;background:#F2B705}' +
    '.pfk-o{display:grid;grid-template-columns:26px 1fr auto;gap:9px;align-items:center;width:100%;min-height:50px;margin:7px 0 0;padding:7px 11px;text-align:left;font:inherit;color:#111;background:#fff;border:2.5px solid #111;border-radius:11px;cursor:pointer}.pfk-o i{font-style:normal;font-size:1.25rem}.pfk-t{min-width:0}.pfk-o b{display:block;font-size:.95rem;line-height:1.25}.pfk-o small{display:block;font-size:.8rem;color:#444}.pfk-o em{font-style:normal;font-weight:800;font-size:.85rem;color:#0e6b36;white-space:nowrap}.pfk-o[aria-pressed=true]{background:#FFF1A8;box-shadow:3px 3px 0 #111}.pfk-o:disabled{background:#e7e7ea;opacity:.75;cursor:default}' +
    '.pfk-tg{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:5px}.pfk-tg li{display:grid;grid-template-columns:26px 1fr auto;gap:9px;align-items:center;padding:6px 10px;border:2px solid #111;border-radius:10px;background:#fff;color:#111}.pfk-tg i{font-style:normal;font-weight:800;text-align:center}.pfk-tg b{display:block;font-size:.92rem}.pfk-tg small{display:block;font-size:.78rem;color:#444}.pfk-tg em{font-style:normal;font-weight:800;font-size:.85rem;white-space:nowrap}.pfk-tg .is-kini{background:#FFE45C;box-shadow:3px 3px 0 #111}.pfk-tg .is-siap{background:#dff3e4}.pfk-tg .is-kunci{background:#f1f1f3}.pfk-j{border-color:#0e6b36;box-shadow:4px 4px 0 #0e6b36}' +
    '.pfk-s{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.pfk-s .btn{background:#fff;color:#111;padding:6px 4px}.pfk-s .btn[aria-pressed=true]{background:#111;color:#FFE45C}.pfk .btn--block{margin-top:12px}@media(min-width:900px){.pfk-g{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}}';
  D.head.appendChild(st);
  W.NusaProfesional_UI = { panel: panel, maju: maju };
})(window);
