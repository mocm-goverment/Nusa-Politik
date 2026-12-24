/* ==========================================================================
   Nusa Politik — js/rival.js   (v7.28)  Tahap Kesukaran & AI Pencabar Dinamik
     p.settings.difficultyLevel : 'EASY' | 'NORMAL' | 'HARDCORE'   (dipilih semasa daftar, DIKUNCI selepas itu)
     p.rival = { siri, tahunReset, senaraiPencabar:{ cawangan|sayap|bahagian: { nama, kuasa, tren, serang } }, amaran:[] }
   tick()           dipanggil oleh Calendar.majuBulan pada akhir setiap bulan (nextMonthTick)
   bonusPesaing()   dipanggil oleh election.bina: pencabar menguatkan calon lawan sebenar
   htmlKad(p)       kad "Pencabar Utama" (tab Pemilihan)
   v14.50 (audit AI lawan, mockup dipersetujui): pencabar ikut jawatan tertinggi pemain (Cawangan / Bahagian / Pusat baharu, + Sayap; maks 2),
     kekal sepenggal (diganti hanya selepas tahun pemilihan), personaliti (Penyusun / Populis / Pemfitnah) dengan serangan berbeza
     (Biasa 12%, Hardcore 35%), dan tindakan pemain sekali sebulan setiap pencabar: Rangkul, Dedah rekod, Lawan di lapangan.
   Andaian: kuasa pencabar 0-100; peratus "Anda" = kekuatan anda / (kekuatan anda + kuasa pencabar). Tiada pencabar PRU
   berasingan (PRU tidak boleh maju bulan semasa kempen); keputusan PRU kekal mengikut model sedia ada.
   ========================================================================== */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.MyPolitikRival = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (root) {
  'use strict';

  var TAHAP = {
    EASY:     { label: 'Mudah',    stress: 0.75, belanja: 0.8, mula: 25, naik: 0.6, musim: 0, serang: 0,    lalaiAI: 'Pasif: mengumpul sokongan perlahan' },
    NORMAL:   { label: 'Biasa',    stress: 1,    belanja: 1,   mula: 35, naik: 1.1, musim: 1.5, serang: 0.12, lalaiAI: 'Aktif menjelang musim pemilihan' },
    HARDCORE: { label: 'Hardcore', stress: 1.4,  belanja: 1.2, mula: 45, naik: 1.6, musim: 3, serang: 0.35, lalaiAI: 'Agresif: lobi, fitnah, dana politik' }
  };
  var LALAI = 'NORMAL';
  var TINGKAP = { cawangan: 4, sayap: 4, bahagian: 7, pusat: 9 };                // bulan mula musim pemilihan peringkat itu
  var NAMA_L = ['Ismail', 'Faizal', 'Rosli', 'Hafiz', 'Azman', 'Kamarul', 'Zulkifli', 'Razak', 'Shahrul', 'Mazlan', 'Fadzil', 'Hisham', 'Nasir', 'Amran'];
  var NAMA_P = ['Norhayati', 'Salmah', 'Rohana', 'Zaleha', 'Aminah', 'Faridah', 'Suraya', 'Marlina', 'Haslinda', 'Rosnah'];
  var NAMA_2 = ['Harun', 'Rahman', 'Hamid', 'Yusof', 'Ahmad', 'Daud', 'Ibrahim', 'Othman', 'Jaafar', 'Salleh', 'Mansor', 'Abdullah'];
  var NAMA_PERINGKAT = { cawangan: 'Cawangan', sayap: 'Sayap', bahagian: 'Bahagian', pusat: 'Pusat' };
  var GAYA = { penyusun: { ikon: '🧩', nama: 'Penyusun', status: 'Melobi AJK dan perwakilan' }, populis: { ikon: '📢', nama: 'Populis', status: 'Menjalankan program akar umbi' }, pemfitnah: { ikon: '🐍', nama: 'Pemfitnah', status: 'Menyebar cerita buruk tentang anda' } };
  var TINDAK = { rangkul: { ap: 3, myr: 2000, kuasa: -10, undur: 0.2 }, dedah: { ap: 2, kuasa: -8, etika: 5, modal: -3 }, lapangan: { ap: 2, kuasa: -3, sokong: 4 } };

  function S() { return root.MyPolitikSave || (typeof require === 'function' ? tryReq('./save.js') : null); }
  function tryReq(f) { try { return require(f); } catch (e) { return null; } }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function tahap(p) { var k = p && p.settings && p.settings.difficultyLevel; return TAHAP[k] ? k : LALAI; }
  function cfg(p) { return TAHAP[tahap(p)]; }
  function sah(k) { return !!TAHAP[k]; }

  /* ---- peringkat pencabar bagi pemain ---- */
  /** v14.50: pencabar ikut jawatan tertinggi pemain (maks 2: peringkat utama + sayap). */
  function peringkatPemain(p) {
    var js = Array.isArray(p.jawatanList) ? p.jawatanList : [], ada = function (pr) { return js.some(function (j) { return j && j.peringkat === pr; }); };
    if (p.parti === 'BERSAMA') { return ada('pusat') ? ['pusat'] : []; }   // v16.15: tiada jawatan cawangan / bahagian untuk dicabar
    var l = [ada('pusat') ? 'pusat' : ada('bahagian') ? 'bahagian' : 'cawangan'];
    if (p.sayap && p.sayap !== 'utama' && l[0] !== 'pusat') { l.push('sayap'); }
    return l;
  }
  function rngBenih(p, lv, siri) { var S0 = S(); return S0.rngBerbenih(String(p.id) + '|rival|' + lv + '|' + siri); }
  function G0() { return root.MyPolitikGelaran || (typeof require === 'function' ? (function () { try { return require('./gelaran.js'); } catch (e) { return null; } })() : null); }
  function janaNama(p, lv, siri) {
    var r = rngBenih(p, lv, siri), lelaki = lv === 'sayap' ? p.sayap === 'pemuda' : r() < 0.7;
    var DT = root.MyPolitikData;                   // v11.3: pencabar parti Sarawak boleh bernama Dayak (ikut komposisi DUN)
    if (DT && DT.janaNama) { return DT.janaNama(r, lelaki ? 'L' : 'P', lv === 'bahagian' ? 'bahagian' : lv === 'pusat' ? 'dato' : null, { sayap: lv === 'sayap' ? p.sayap : null }); }   // v15.05: semua parti      // v13.20: semua parti bukan UMNO ikut kaum majoriti parti
    var a = (lelaki ? NAMA_L : NAMA_P)[Math.floor(r() * (lelaki ? NAMA_L.length : NAMA_P.length))], b = NAMA_2[Math.floor(r() * NAMA_2.length)];
    var G = G0();                                  // v8.24: gelaran NPC (Bahagian: sebahagian sahaja)
    return ((lv === 'bahagian' || lv === 'pusat') && G && G.awalanNPC ? G.awalanNPC(r, lv === 'pusat' ? 'dato' : 'bahagian', lelaki ? 'L' : 'P') : '') + a + ' ' + b;
  }
  /** v13.20: pencabar diambil daripada Struktur (Naib di peringkat itu; siri seterusnya: AJK). null jika tiada. */
  function namaStruktur(p, lv, siri) {
    var OG = root.MyPolitikOrganisasi; if (!OG || !OG.pemegangSlot) { return null; }
    try {
      var sy = lv === 'sayap' ? (p.sayap && p.sayap !== 'utama' ? p.sayap : null) : null; if (lv === 'sayap' && !sy) { return null; }
      if (lv === 'pusat') { return null; }
      var pr = lv === 'bahagian' ? 'bahagian' : 'cawangan', n = Number(siri) || 0, x = n === 0 ? OG.pemegangSlot(p, pr, sy, 'naib') : OG.pemegangSlot(p, pr, sy, 'ajk', n - 1);
      return x && !x.pemain ? x.nama : null;
    } catch (e) { return null; }
  }
  function gayaRawak(p, lv, siri) { var k = Object.keys(GAYA), r = rngBenih(p, lv + '|gaya', siri); return k[Math.floor(r() * k.length)]; }
  function baru(p, lv, siri) { return { nama: namaStruktur(p, lv, siri) || janaNama(p, lv, siri), kuasa: cfg(p).mula, tren: 0, serang: null, gaya: gayaRawak(p, lv, siri) }; }

  function pastikan(p) {
    var r = p.rival && typeof p.rival === 'object' ? p.rival : { siri: 1, tahunReset: p.tahun, senaraiPencabar: {}, amaran: [] };
    r.senaraiPencabar = r.senaraiPencabar || {};
    peringkatPemain(p).forEach(function (lv) { if (!r.senaraiPencabar[lv]) { r.senaraiPencabar[lv] = baru(p, lv, r.siri || 1); } });
    Object.keys(r.senaraiPencabar).forEach(function (lv) { if (peringkatPemain(p).indexOf(lv) < 0) { delete r.senaraiPencabar[lv]; } else if (!GAYA[r.senaraiPencabar[lv].gaya]) { r.senaraiPencabar[lv].gaya = gayaRawak(p, lv, r.siri || 1); } });   // v14.50: simpanan lama diberi personaliti
    return r;
  }

  /* ---- kekuatan pemain (0-100) bagi peringkat ---- */
  var KUNCI = { cawangan: ['akarUmbi', 'ketuaCawangan'], sayap: ['akarUmbi', 'ajk'], bahagian: ['ajk', 'perwakilan'], pusat: ['perwakilan', 'ajk'] };
  var SKALA_IP = { cawangan: 120, sayap: 160, bahagian: 250, pusat: 450 };
  function kekuatanPemain(p, lv) {
    var k = KUNCI[lv].map(function (x) { return Number((p.kesetiaan || {})[x]) || 0; }), avg = k.reduce(function (a, b) { return a + b; }, 0) / k.length;
    return clamp(avg * 0.7 + Math.min(100, 100 * (Number(p.ip) || 0) / SKALA_IP[lv]) * 0.3, 1, 100);
  }
  function peratusAnda(p, pen, lv) { var a = kekuatanPemain(p, lv); return Math.round(a / (a + Math.max(1, pen.kuasa)) * 100); }
  function ancaman(pen, p, lv) { var s = 100 - peratusAnda(p, pen, lv); return s >= 55 ? 'TINGGI' : s >= 45 ? 'SEDERHANA' : 'RENDAH'; }

  /* ---- bulan hingga musim ---- */
  function bulanKeMusim(p, lv) { var m = TINGKAP[lv], b = Number(p.bulan) || 1; return m >= b ? m - b : m + 12 - b; }
  function tahunPemilihanT(t) { var E = root.MyPolitikElection || (typeof require === 'function' ? tryReq('./election.js') : null); return !E || !E.adalahTahunPemilihan || E.adalahTahunPemilihan(t); }
  function tahunPemilihan(p) { var E = root.MyPolitikElection || (typeof require === 'function' ? tryReq('./election.js') : null); return !E || !E.adalahTahunPemilihan || E.adalahTahunPemilihan(p.tahun); }

  /* ---- serangan Hardcore ---- */
  var SERANGAN = [
    { id: 'lobi',  huraian: function (n) { return n + ' melobi AJK dan perwakilan menentang anda.'; },  kesan: { kesetiaan: { ajk: -4, perwakilan: -4 } } },
    { id: 'fitnah', huraian: function (n) { return n + ' melancarkan kempen memburukkan imej anda.'; }, kesan: { reputasi: -3, kesetiaan: { akarUmbi: -4 } } },
    { id: 'dana',  huraian: function (n) { return n + ' mengagihkan dana politik untuk memotong sokongan anda secara mendadak.'; }, kesan: { kesetiaan: { akarUmbi: -8, ketuaCawangan: -6, ajk: -3 } } },
    { id: 'program', huraian: function (n) { return n + ' menganjurkan program akar umbi besar-besaran untuk menarik penyokong anda.'; }, kesan: { kesetiaan: { akarUmbi: -6 } } }
  ];
  var SERANG_GAYA = { penyusun: ['lobi', 'lobi', 'dana'], populis: ['program', 'program', 'dana'], pemfitnah: ['fitnah', 'fitnah', 'dana'] };   // v14.50: serangan ikut personaliti
  function pilihSerangan(pen, rng) { var l = SERANG_GAYA[pen.gaya] || ['lobi', 'fitnah', 'dana'], id = l[Math.floor(rng() * l.length)]; return SERANGAN.filter(function (x) { return x.id === id; })[0]; }

  /** Satu denyut bulanan. Pulang { peristiwa:[{jenis,mesej}] }. */
  function tick(opts) {
    opts = opts || {};
    var s = S(), p = s && s.loadPlayer(), ev = [];
    if (!p || p.tamat) { return { peristiwa: ev }; }
    var c = cfg(p), rng = opts.rng || Math.random, r = pastikan(p), pemilihan = tahunPemilihan(p), amaran = [];
    if (p.tahun !== r.tahunReset && (Number(p.bulan) || 1) === 1) {            // v14.50: pencabar baharu HANYA selepas tahun pemilihan (kekal sepenggal)
      var lepasPilih = tahunPemilihanT(p.tahun - 1); r.tahunReset = p.tahun;
      if (lepasPilih) { r.siri = (r.siri || 1) + 1; Object.keys(r.senaraiPencabar).forEach(function (lv) { r.senaraiPencabar[lv] = baru(p, lv, r.siri); }); }
    }
    var kesan = { kesetiaan: {}, reputasi: 0 }, ada = false;
    Object.keys(r.senaraiPencabar).forEach(function (lv) {
      var pen = r.senaraiPencabar[lv], lama = peratusAnda(p, pen, lv), dekat = pemilihan && bulanKeMusim(p, lv) <= 2;
      var naik = c.naik + (dekat ? c.musim : 0) + (rng() * 2 - 1);
      if (tahap(p) === 'EASY') { naik = Math.min(naik, 1.5); }
      var kuatAnda = kekuatanPemain(p, lv);
      if (kuatAnda > 65) { naik -= (kuatAnda - 65) / 12; }                   // pemain kukuh melambatkan pencabar
      naik *= clamp((95 - pen.kuasa) / 55, 0.2, 1);                           // makin kuat, makin perlahan (siling)
      pen.kuasa = clamp(Math.round((pen.kuasa + naik) * 10) / 10, 10, 95);
      pen.serang = null;
      if (c.serang > 0 && (dekat || pen.kuasa >= 55) && rng() < c.serang) {   // v14.50: Biasa juga menyerang (12%)
        var sr = pilihSerangan(pen, rng), MDr = root.MyPolitikMedia || (typeof require === 'function' ? tryReq('./media.js') : null);
        if (sr.id === 'fitnah' && MDr && MDr.bolehBerita) { if (!MDr.bolehBerita(p)) { sr = SERANGAN[0]; } else { MDr.tandaBerita('pencabar'); p = s.loadPlayer(); } }   // v14.51: satu kitaran berita sebulan
        pen.serang = sr.id; ada = true;
        Object.keys(sr.kesan.kesetiaan || {}).forEach(function (k) { kesan.kesetiaan[k] = (kesan.kesetiaan[k] || 0) + sr.kesan.kesetiaan[k]; });
        kesan.reputasi += sr.kesan.reputasi || 0;
        var m = sr.huraian(pen.nama) + ' (' + NAMA_PERINGKAT[lv] + ')';
        amaran.push(m); ev.push({ jenis: 'pencabar_serang', mesej: m });
      }
      pen._lama = lama;
    });
    if (ada) { s.applyEffects({ kesetiaan: kesan.kesetiaan, reputasi: kesan.reputasi }, { kiraTindakan: false, log: { tindakan: 'pencabar_serang', nama: 'Serangan pencabar', peringkat: 'bulan' } }); p = s.loadPlayer(); }
    Object.keys(r.senaraiPencabar).forEach(function (lv) {
      var pen = r.senaraiPencabar[lv]; pen.tren = pen._lama - peratusAnda(p, pen, lv); delete pen._lama;      // + = pencabar naik (peratusan anda turun)
      var tinggi = ancaman(pen, p, lv) === 'TINGGI', baruTinggi = tinggi && !pen.tinggi; pen.tinggi = tinggi;      // amaran hanya apabila baru melepasi ambang
      if (baruTinggi && !pen.serang) { ev.push({ jenis: 'pencabar_amaran', mesej: pen.nama + ' (' + NAMA_PERINGKAT[lv] + ') kini mendahului anda. Jaga sokongan sebelum musim pemilihan.' }); }
    });
    r.amaran = amaran;
    s.applyEffects({}, { kiraTindakan: false, patch: { rival: r } });
    return { peristiwa: ev };
  }

  /** Tambahan kekuatan calon lawan terkuat dalam pertandingan jawatan; pulang { bonus, nama } atau null. */
  function bonusPesaing(p, peringkat, jenis) {
    if (jenis === 'perwakilan' || !p || !p.rival || !p.rival.senaraiPencabar) { return null; }
    var lv = peringkat === 'cawangan' ? 'cawangan' : peringkat === 'bahagian' ? 'bahagian' : peringkat === 'pusat' ? 'pusat' : /^sayap_/.test(peringkat) ? 'sayap' : null;
    var pen = lv && p.rival.senaraiPencabar[lv]; if (!pen) { return null; }
    return { bonus: clamp((pen.kuasa - 40) * 0.25, -3, 10), nama: pen.nama };
  }

  /* ---- v14.50: tindakan pemain terhadap pencabar (sekali sebulan setiap pencabar) ---- */
  function idx(p) { return (parseInt(p.tahun, 10) || 0) * 12 + (parseInt(p.bulan, 10) || 1); }
  function pengganda(p) { var EV = root.MyPolitikEvents || (typeof require === 'function' ? tryReq('./events.js') : null); try { return EV && EV.pengganda ? EV.pengganda(p) : 1; } catch (e) { return 1; } }
  function kosTindak(p, jenis) { var t = TINDAK[jenis]; return { ap: t.ap, myr: t.myr ? Math.round(t.myr * pengganda(p)) : 0 }; }
  function bolehTindak(p, lv, jenis) {
    var r = p.rival && p.rival.senaraiPencabar, pen = r && r[lv], k = TINDAK[jenis] ? kosTindak(p, jenis) : null;
    if (!pen || !k) { return { boleh: false, sebab: 'Tiada pencabar.' }; }
    if (pen.tindak === idx(p)) { return { boleh: false, sebab: 'Sekali sebulan bagi setiap pencabar.' }; }
    if ((Number(p.ap) || 0) < k.ap) { return { boleh: false, sebab: 'AP tidak mencukupi (perlu ' + k.ap + ').' }; }
    if (k.myr && (Number(p.myr) || 0) < k.myr) { return { boleh: false, sebab: 'Dana tidak mencukupi (perlu RM ' + k.myr.toLocaleString('en') + ').' }; }
    return { boleh: true, sebab: '' };
  }
  function tindak(lv, jenis, o) {
    o = o || {}; var s = S(), p = s && s.loadPlayer(); if (!p) { return { ok: false, ralat: 'Tiada profil.' }; }
    var b = bolehTindak(p, lv, jenis); if (!b.boleh) { return { ok: false, ralat: b.sebab }; }
    var r = pastikan(JSON.parse(JSON.stringify(p))), pen = r.senaraiPencabar[lv], t = TINDAK[jenis], k = kosTindak(p, jenis), kesan = { ap: -k.ap }, patch = {}, mesej, rng = o.rng || Math.random;
    if (k.myr) { kesan.myr = -k.myr; }
    pen.tindak = idx(p); pen.kuasa = clamp(Math.round((pen.kuasa + t.kuasa) * 10) / 10, 10, 95);
    if (jenis === 'rangkul') {
      if (rng() < t.undur) { var lama = pen.nama, nb = baru(p, lv, (r.siri || 1) * 10 + idx(p) % 10); nb.kuasa = Math.max(10, cfg(p).mula - 10); nb.tindak = idx(p); r.senaraiPencabar[lv] = nb; mesej = lama + ' berundur dan kini menyokong anda. Pencabar baharu yang lebih lemah muncul: ' + nb.nama + '.'; }
      else { mesej = 'Anda merangkul ' + pen.nama + '. Kuasa pencabar ' + t.kuasa + '.'; var DTp = root.MyPolitikData, pg = DTp && DTp.panggilan ? DTp.panggilan(pen.nama, /\s(binti|a\/p)\s/.test(pen.nama) ? 'P' : 'L') : ''; if (pg) { mesej += ' Kini anda memanggilnya ' + pg + '.'; } }   // v15.05: nama panggilan mesra
    } else if (jenis === 'dedah') {
      var E = root.MyPolitikEtika || (typeof require === 'function' ? tryReq('./etika.js') : null);
      if (E && E.getEtika) { var e = E.getEtika(p); e.risiko = clamp((Number(e.risiko) || 0) + t.etika, 0, 100); e.modal = clamp((Number(e.modal) || 0) + t.modal, 0, 100); patch.etika = e; }
      mesej = 'Rekod lama ' + pen.nama + ' didedahkan. Kuasa pencabar ' + t.kuasa + ', Risiko Etika parti +' + t.etika + ', Modal Sosial ' + t.modal + '.';
    } else {
      kesan.kesetiaan = {}; kesan.kesetiaan[KUNCI[lv][0]] = t.sokong;
      mesej = 'Anda turun padang menentang pengaruh ' + pen.nama + '. Sokongan +' + t.sokong + ', kuasa pencabar ' + t.kuasa + '.';
    }
    patch.rival = r;
    var h = s.applyEffects(kesan, { kiraTindakan: true, pindahan: true, patch: patch, log: { tindakan: 'pencabar_' + jenis, nama: 'Pencabar ' + NAMA_PERINGKAT[lv] + ': ' + jenis, peringkat: 'ahli' } });
    return h.ok ? { ok: true, mesej: mesej } : { ok: false, ralat: h.ralat };
  }

  /** Pelarasan tahap kesukaran (digunakan oleh save.applyEffects dan stress.js). */
  function pengali(p, jenis) { return cfg(p)[jenis === 'belanja' ? 'belanja' : 'stress']; }

  /* ---- UI ---- */
  var LABEL_TINDAK = { rangkul: '🤝 Rangkul', dedah: '🗂️ Dedah rekod', lapangan: '🎯 Lawan di lapangan' };
  function butangTindak(p, lv) {
    return '<div class="rv-ak">' + Object.keys(TINDAK).map(function (j) {
      var b = bolehTindak(p, lv, j), k = kosTindak(p, j);
      return '<button type="button" class="btn btn--sm" data-rv="' + j + '" data-lv="' + lv + '"' + (b.boleh ? '' : ' disabled title="' + esc(b.sebab) + '"') + '><span>' + LABEL_TINDAK[j] + '</span> <small>' + k.ap + ' AP' + (k.myr ? ' · RM ' + k.myr.toLocaleString('en') : '') + '</small></button>';
    }).join('') + '</div>';
  }
  if (root.document && root.document.addEventListener) {
    root.document.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest('[data-rv]') : null; if (!b || b.disabled) { return; }
      var h = tindak(b.getAttribute('data-lv'), b.getAttribute('data-rv')), U = root.NusaUI;
      if (U && U.toast) { U.toast(h.ok ? h.mesej : h.ralat, h.ok ? 'ok' : 'ralat'); } if (U && U.render) { U.render(); }
    });
  }
  function htmlKad(p) {
    if (!p || !S()) { return ''; }
    if (p.parti === 'BERSAMA' && !peringkatPemain(p).length) { return ''; }   // v16.15
    var r = p.rival && p.rival.senaraiPencabar ? p.rival : null, c = cfg(p);
    var h = '<section class="card pp-rival" aria-label="Pencabar Utama"><h2 class="stats-panel__title">⚠️ Pencabar Utama <small>· Bulan ' + esc(root.MyPolitikCalendar && root.MyPolitikCalendar.bulanTeks ? root.MyPolitikCalendar.bulanTeks(p.bulan) : p.bulan) + ' · ' + esc(c.label) + ' (dikunci)</small></h2>';
    if (!r) { return h + '<p class="note">Pencabar mula muncul apabila bulan bertukar. ' + esc(c.lalaiAI) + '.</p></section>'; }
    Object.keys(r.senaraiPencabar).forEach(function (lv) {
      var pen = r.senaraiPencabar[lv], a = peratusAnda(p, pen, lv), b = 100 - a, an = ancaman(pen, p, lv), kelas = an === 'TINGGI' ? 'b' : an === 'SEDERHANA' ? 'k' : 'o';
      var tren = Math.round(pen.tren || 0), dekat = tahunPemilihan(p) && bulanKeMusim(p, lv) <= 2;
      var gy = GAYA[pen.gaya] || GAYA.penyusun;
      var status = pen.serang ? 'Menyerang bulan ini' : dekat ? 'Berkempen menjelang musim pemilihan' : tahap(p) === 'EASY' ? 'Mengumpul sokongan perlahan' : gy.status;
      h += '<div class="rv"><h3><span>' + esc(NAMA_PERINGKAT[lv]) + '</span>: <span data-i18n-skip>' + esc(pen.nama) + '</span> <span class="rv-lv ' + kelas + '">' + an + '</span> <span class="rv-gaya">' + gy.ikon + ' <span>' + esc(gy.nama) + '</span></span></h3><small>' + esc(status) + '</small>' +
        '<div class="rv-m" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + b + '" aria-label="Sokongan pencabar ' + esc(pen.nama) + '"><i class="a" style="width:' + a + '%"></i><i class="b" style="width:' + b + '%"></i></div>' +
        '<div class="rv-t"><span><b>Anda ' + a + '%</b></span><span>Pencabar ' + b + '% ' + (tren > 0 ? '<b class="rv-n">▲ +' + tren + '</b>' : tren < 0 ? '<b class="rv-b">▼ ' + String(tren).replace('-', '−') + '</b>' : '<b>▬ 0</b>') + '</span></div>' + butangTindak(p, lv) + '</div>';
    });
    (r.amaran || []).forEach(function (m) { h += '<div class="rv-w"><b>Amaran:</b> ' + esc(m) + '</div>'; });
    return h + '</section>';
  }

  return { TAHAP: TAHAP, LALAI: LALAI, sah: sah, tahap: tahap, pengali: pengali, tick: tick, bonusPesaing: bonusPesaing, htmlKad: htmlKad, pastikan: pastikan, GAYA: GAYA, TINDAK: TINDAK, peringkatPemain: peringkatPemain, bolehTindak: bolehTindak, tindak: tindak, peratusAnda: peratusAnda, kekuatanPemain: kekuatanPemain };
});
