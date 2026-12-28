/* ==========================================================================
   Nusa Politik — js/pejabat-3d.js   (v16.03)
   "Pejabat Anda" 3D (pilihan, dibuka dari Profil › Ringkasan): bilik gerakan cawangan → Bahagian → wakil rakyat → Menteri → PM.
   Paparan sahaja; tiada kesan pada angka permainan. Isi bilik ikut simpanan: jawatan, Stress, pencapaian, keluarga, warna parti.
   Ketik barang = maklumat dan pintasan ke bahagian berkaitan. Enjin: js/dewan-3d-enjin.js (sumber tools/dewan3d/pejabat.mjs).
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave, KUNCI = 'nusa-pejabat';
  var en = null, el = null;
  function U() { return W.NusaUI || {}; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(m, j) { if (U().toast) { U().toast(m, j); } }
  function cuba(f, l) { try { var x = f(); return x === undefined || x === null ? l : x; } catch (e) { return l; } }
  function num(x, l) { return isFinite(Number(x)) ? Number(x) : l; }

  var BILIK = [
    { nama: 'Bilik gerakan Cawangan', ket: 'Meja lipat, kipas dan kerusi plastik pinjam.', ikon: '🪑' },
    { nama: 'Pejabat Bahagian', ket: 'Ada penghawa dingin, kabinet fail dan seorang kerani.', ikon: '🗄️' },
    { nama: 'Pejabat Wakil Rakyat', ket: 'Pusat khidmat rakyat: tetamu datang setiap hari.', ikon: '🏢' },
    { nama: 'Pejabat Menteri', ket: 'Tingkat 20, meja mesyuarat dan pegawai khas.', ikon: '🏙️' },
    { nama: 'Pejabat Perdana Menteri', ket: 'Bilik yang dahulu hanya anda lihat di televisyen.', ikon: '👑' }
  ];
  /* warna parti sahaja (tiada logo): u = utama, c = kedua */
  var WARNA = { UMNO: ['#C8102E', '#FFFFFF'], PAS: ['#0A7A3B', '#FFFFFF'], PKR: ['#3FB2EA', '#D7262E'], DAP: ['#D71920', '#FFFFFF'], AMANAH: ['#F27A1A', '#FFFFFF'], BERSATU: ['#D7262E', '#1B1B20'], MCA: ['#12306E', '#E8C234'], MIC: ['#1E7A43', '#E8C234'], PPP: ['#D7262E', '#2A1414'],
    PBB: ['#2F6E3E', '#E8C234'], SUPP: ['#D7262E', '#F2D234'], WARISAN: ['#5EC2E6', '#16306B'], GAGASAN: ['#5EC2E6', '#D7262E'], PBS: ['#3FA0DE', '#E2C28A'], UPKO: ['#12306E', '#C0272D'], LDP: ['#E8731C', '#FFFFFF'], PBRS: ['#1F3FB5', '#F2D234'], PEJUANG: ['#005A78', '#FFFFFF'], MUDA: ['#1B1B1B', '#FFCF00'], BERSAMA: ['#1D3A8F', '#F5C518'], PSM: ['#C8102E', '#FFFFFF'], BERJASA: ['#7A2A5E', '#FFFFFF'], PSENDIRI: ['#555B66', '#FFFFFF'] };

  /* ---------- baca simpanan ---------- */
  /** Tahap pejabat (0-4) dan jawatan untuk papan nama, ikut jawatan tertinggi SEKARANG. */
  function tahap(p) {
    var kb = cuba(function () { return W.MyPolitikKabinet.getKabinet(p); }, {}), rl = kb.hasGovernmentRole ? kb.roleLevel : 'NONE';
    if (rl === 'PERDANA_MENTERI') { return { t: 4, jawatan: 'Perdana Menteri' }; }
    if (rl && rl !== 'NONE') { return { t: 3, jawatan: rl === 'TIMBALAN_PM' ? 'Timbalan Perdana Menteri' : kb.portfolioName || 'Menteri' }; }
    var st = cuba(function () { return W.MyPolitikPRU.semuaStatus(p); }, []); if (st.length) { return { t: 2, jawatan: st.some(function (x) { return x.jenis === 'MP'; }) ? 'Ahli Parlimen' : 'ADUN' }; }
    if (cuba(function () { return W.MyPolitikSenat.aktif(p); }, false)) { return { t: 2, jawatan: 'Senator' }; }
    var jw = Array.isArray(p.jawatanList) ? p.jawatanList : [], pecat = cuba(function () { return W.MyPolitikPRU.dipecat(p); }, false), atas = jw.slice().sort(function (a, b) { return num(b.pangkat, 0) - num(a.pangkat, 0); })[0];
    if (pecat || !atas) { return { t: 0, jawatan: pecat ? 'Ahli Politik Bebas' : p.jawatan || 'Ahli Biasa' }; }
    return { t: num(atas.pangkat, 0) >= 8 ? 2 : atas.peringkat === 'cawangan' ? 0 : 1, jawatan: atas.jawatan || p.jawatan };
  }
  function stres(p) { return num(cuba(function () { return W.MyPolitikStres.ringkasan(p).stress; }, p.stress), 0); }
  function pencapaian() { return cuba(function () { return Object.keys(W.MyPolitikPencapaian.muat().dibuka).length; }, 0); }
  function keluarga(p) { return cuba(function () { return W.MyPolitikKeluarga.keadaan(p); }, null); }
  /** v16.57 (baris 197): gambar bendera parti sendiri untuk tekstur 3D. */
  function muatBendera(x) { var M = W.MyPolitikPartiSendiri, u = M && M.benderaPemain && x.m.bendera ? M.benderaPemain(x.p) : null; return new Promise(function (r) { if (!u) { r(); return; } var i = new W.Image(); i.onload = function () { x.m.bendera.img = i; r(); }; i.onerror = function () { r(); }; i.src = u; }); }
  function data(p) {
    var th = tahap(p), sv = stres(p), kl = keluarga(p), kes = p.kesetiaan || {}, w = WARNA[p.parti] || ['#C8102E', '#FFFFFF'], pecat = cuba(function () { return W.MyPolitikPRU.dipecat(p); }, false);
    var jan = /^p/i.test(String((p.demografik && p.demografik.jantina) || 'L')), av = p.avatar || (p.demografik && p.demografik.kategoriKod) || '', umur = num(cuba(function () { return W.MyPolitikHayat.umurSemasa(p); }, 40), 40);
    var tudung = jan && av !== 'wanita2' && !/^(DAP|MCA|MIC|PPP|SUPP|LDP|PSM|UPKO|PBRS|PBS)$/.test(p.parti || '');
    var ah = [], C = ['#C8102E', '#F2B705', '#2A4FC0', '#137A55', '#7B4FD0'];
    ah.push({ dewasa: true, warna: '#FFFFFF' }); if (kl && kl.pasangan) { ah.push({ dewasa: true, warna: C[0] }); } (kl ? kl.anak : []).slice(0, 3).forEach(function (a, i) { ah.push({ dewasa: num(a.umur, 0) >= 15, warna: C[(i + 1) % 5] }); });
    var kr = th.t === 4 ? cuba(function () { var k = W.MyPolitikDewan.kerusi(p); return k ? (k.kerajaanBN === false ? k.jumlah - k.BN : k.BN) : null; }, null) : null;
    return { p: p, th: th, stres: sv, kl: kl, pc: pencapaian(), kes: kes, kerusi: kr, pecat: pecat,
      m: { tahap: th.t, stres: sv >= 60 ? 2 : sv >= 35 ? 1 : 0, piala: pencapaian(), keluarga: ah, papan: { nilai: [num(kes.akarUmbi, 0), num(kes.ketuaCawangan, 0), num(kes.ajk, 0), num(kes.perwakilan, 0), num(p.reputasi, 0)] },
        saya: { baju: p.parti === 'PKR' || p.parti === 'UMNO' || pecat ? '#FFFFFF' : w[0], lencana: pecat ? '#9AA0AA' : p.parti === 'PKR' || p.parti === 'UMNO' ? w[0] : w[1], kulit: 0, tudung: tudung ? (p.parti === 'PKR' ? '#F8FAFC' : w[0]) : null, rambut: umur >= 60 ? '#D5D7DD' : '#1B1713', panjang: jan && !tudung },
        bendera: pecat ? null : { u: w[0], c: w[1] }, bunting: pecat ? ['#9AA0AA', '#5B606B'] : w } };
  }

  /* ---------- barang: maklumat & pintasan ---------- */
  function info(n, x) {
    var p = x.p, t = x.th.t, kl = x.kl, k = x.kes, pct = function (v) { return Math.round(num(v, 0)) + '%'; }, dw = D.getElementById('tab-dewan'), adaDewan = dw && !dw.hidden;
    var I = {
      'Tingkap': ['Pemandangan', ['Rumah kampung dan pokok kelapa.', 'Deretan rumah kedai di pekan.', 'Bandar di kawasan anda.', 'Bangunan tinggi dari tingkat 20.', 'Pusat pentadbiran di tepi tasik.'][t], 'Buka Peta', 'peta'],
      'Meja': ['Meja anda', x.m.stres === 2 ? 'Kertas berselerak dan kopi bertimbun. Rehat atau ambil percutian.' : x.m.stres === 1 ? 'Kerja mula bertimbun.' : 'Kemas dan teratur.', 'Buka Tindakan', 'tindakan', 'Stress ' + Math.round(x.stres) + ' / 100'],
      'Anda': [null, null, 'Buka Profil', 'profil:ringkasan'],
      'Papan': [x.kerusi != null ? 'Kerusi kerajaan' : 'Papan sokongan', null, adaDewan && t >= 2 ? 'Buka Dewan' : 'Buka Pemilihan', adaDewan && t >= 2 ? 'dewan' : 'pemilihan'],
      'Keluarga': ['Gambar keluarga', kl && kl.pasangan ? (kl.anak.length ? 'Anda, pasangan dan anak-anak.' : 'Anda dan pasangan.') : 'Masih bujang; bingkai ini menunggu.', 'Buka Keluarga', 'profil:keluarga'],
      'Piala': ['Rak pencapaian', x.pc ? 'Setiap piala ialah satu pencapaian yang dibuka.' : 'Masih kosong. Pencapaian pertama akan diletakkan di sini.', 'Buka Pencapaian', 'profil:pencapaian', x.pc + ' pencapaian'],
      'Kipas': ['Kipas berdiri', 'Satu-satunya penyejuk di sini.'], 'Penghawa dingin': ['Penghawa dingin', 'Akhirnya.'], 'Pokok': ['Pokok hiasan', 'Kerani anda menyiramnya setiap pagi.'], 'Meja kopi': ['Meja kopi', 'Teh tarik, kurang manis.'],
      'Lampu gantung': ['Lampu gantung', 'Selalu menyala sehingga lewat malam.'], 'Bunting': ['Bunting', 'Lebihan pilihan raya yang lepas.'], 'Bendera negara': ['Jalur Gemilang', 'Berdiri di sebelah meja anda.'],
      'Risalah': ['Kotak risalah', 'Risalah kempen yang belum diedarkan.', 'Buka Tindakan', 'tindakan'],
      'Kerusi plastik': ['Kerusi plastik', 'Dipinjam dari dewan orang ramai. Simpan satu sebagai kenangan.'],
      'Kerusi plastik lama': ['Kerusi plastik dari bilik gerakan pertama', 'Anda bawa ia ke setiap pejabat. Tiada siapa berani membuangnya.', 'Buka Kerjaya', 'profil:kerjaya'],
      'Kabinet fail': ['Kabinet fail', 'Rekod jawatan dan surat pelantikan anda.', 'Buka Jawatan', 'profil:jawatan'],
      'Kerusi tetamu': ['Kerusi tetamu', 'Untuk ahli, penduduk dan tetamu.', 'Buka Mesyuarat', 'mesyuarat'],
      'Bendera parti': ['Bendera parti', 'Bertukar warna jika anda menyertai parti lain.', 'Buka Parti', 'profil:parti'],
      'Sofa': ['Ruang tetamu', 'Tempat perbincangan tidak rasmi dan lobi.', 'Buka Pemilihan', 'pemilihan'],
      'Meja mesyuarat': ['Meja mesyuarat', t === 4 ? 'Jemaah Menteri bersidang di sini.' : 'Mesyuarat kementerian dan jabatan.', 'Buka Kerajaan', 'tindakan:kerajaan'],
      'Kakitangan': ['Kakitangan', x.m.stres === 2 ? '"Banyak aduan masuk pagi ini. Berehatlah sekejap."' : '"Jadual hari ini terkawal."', 'Buka Tindakan', 'tindakan']
    }, v = I[n]; if (!v) { return null; }
    var h = '';
    if (n === 'Anda') { h = '<b data-i18n-skip>' + esc(p.nama) + '</b><span>' + esc(x.th.jawatan) + '</span>'; }
    else if (n === 'Papan') { h = '<b>' + v[0] + (x.kerusi != null ? ': ' + x.kerusi : '') + '</b><span class="pj-kv"><span>Akar umbi</span> <b>' + pct(k.akarUmbi) + '</b> · <span>Ketua Cawangan</span> <b>' + pct(k.ketuaCawangan) + '</b> · <span>AJK</span> <b>' + pct(k.ajk) + '</b> · <span>Perwakilan</span> <b>' + pct(k.perwakilan) + '</b> · <span>Reputasi</span> <b>' + pct(p.reputasi) + '</b></span>'; }
    else { h = '<b>' + esc(v[0]) + '</b><span>' + (v[4] ? '<b>' + esc(v[4]) + '</b> · ' : '') + '<span>' + esc(v[1]) + '</span></span>'; }
    return { h: h, butang: v[2] || null, ke: v[3] || null };
  }
  function pergi(ke) { var a = ke.split(':'); tutup(); if (a[0] === 'profil') { U().gotoTab('profil'); if (U().subProfil) { U().subProfil(a[1]); } } else { if (a[1] && U().subTindakan) { U().subTindakan(a[1]); } U().gotoTab(a[0]); } W.scrollTo(0, 0); }

  /* ---------- pejabat terakhir dilihat (untuk babak pindah pejabat) ---------- */
  function kunci(p) { return KUNCI + '-' + (p.id || 'x'); }
  function dilihat(p) { try { var v = W.localStorage.getItem(kunci(p)); return v === null ? null : Number(v); } catch (e) { return null; } }
  function tanda(p, t) { try { W.localStorage.setItem(kunci(p), String(t)); } catch (e) { /* abai */ } }

  function tutup() { if (en) { en.mati(); en = null; } if (el) { D.removeEventListener('keydown', kekunci, true); el.remove(); el = null; } D.body.classList.remove('u3-buka'); }
  function kekunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); tutup(); } }
  function judul(x) { var b = BILIK[x.th.t]; el.querySelector('.pj-jaw').textContent = x.th.jawatan; el.querySelector('h3').textContent = b.nama; el.querySelector('.pj-ket').textContent = b.ket; el.querySelector('.pj-papan').textContent = x.kerusi != null ? 'Kerusi kerajaan: ' + x.kerusi : 'Sokongan semasa'; }
  /** Teks dalam 3D (papan nama, papan tulis) dibaca semula daripada DOM supaya ikut istilah parti dan bahasa. */
  function teks(x) { return new Promise(function (ya) { judul(x); W.setTimeout(function () { if (!el) { ya(false); return; } x.m.plat = el.querySelector('.pj-jaw').textContent; x.m.papan.tajuk = el.querySelector('.pj-papan').textContent; ya(true); }, 140); }); }
  function buka() {
    var p = S.loadPlayer(); if (!p || el || !W.NusaDewan3D) { return Promise.resolve(false); }
    var x = data(p), lama = dilihat(p), pindah = lama !== null && lama !== x.th.t && lama >= 0 && lama <= 4;
    el = D.createElement('div'); el.className = 'pj'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Pejabat Anda');
    el.innerHTML = '<header><h2>Pejabat Anda</h2><button type="button" class="btn btn--ghost btn--sm" data-pj="tutup" aria-label="Tutup">✕</button></header><div class="pj-pentas"><canvas role="img"></canvas><p class="pj-muat">Memuatkan paparan 3D…</p><div class="pj-info" role="status" hidden></div><div class="pj-pindah" hidden></div></div>' +
      '<footer><div class="pj-jaw"></div><h3></h3><p class="pj-ket"></p><p class="note">Seret untuk memusing. Ketik barang untuk maklumat.</p><span class="pj-papan" aria-hidden="true"></span></footer>';
    el.querySelector('canvas').setAttribute('aria-label', 'Pejabat 3D: seret untuk memusing, cubit untuk zum, ketik barang untuk maklumat.');
    D.body.appendChild(el); D.body.classList.add('u3-buka'); D.addEventListener('keydown', kekunci, true); el.querySelector('[data-pj="tutup"]').focus();
    var jamP = 0;
    el.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-pj]') : null; if (!b) { return; } var a = b.getAttribute('data-pj'); if (a === 'tutup') { W.clearTimeout(jamP); tutup(); } else if (a === 'ke') { pergi(b.getAttribute('data-v')); } else if (a === 'langkau') { masuk(true); } });
    var masukSudah = false;
    function masuk(terus) {
      if (masukSudah || !el || !en) { return; } masukSudah = true; W.clearTimeout(jamP); var b = el.querySelector('.pj-pindah'); tanda(p, x.th.t);
      teks(x).then(function (ok) { return muatBendera(x).then(function () { return ok; }); }).then(function (ok) { if (!ok || !en) { return; } en.pasang(x.m, terus); b.hidden = true; if (pindah) { toast((x.th.t > lama ? '🎉 Pejabat baharu: ' : '📦 Berpindah ke: ') + BILIK[x.th.t].nama, 'ok'); } });
    }
    return W.NusaDewan3D.muat().then(function (E) {
      if (!el) { return false; } var i = el.querySelector('.pj-info');
      en = E.buatPejabat({ kanvas: el.querySelector('canvas'), bekas: el.querySelector('.pj-pentas'),
        ketik: function (n) { var v = n && masukSudah ? info(n, x) : null; i.hidden = !v; if (v) { i.innerHTML = '<div>' + v.h + '</div>' + (v.ke ? '<button type="button" class="btn btn--primary btn--sm" data-pj="ke" data-v="' + esc(v.ke) + '">' + esc(v.butang) + '</button>' : ''); } },
        perlahan: function () { if (!api.uji) { toast('Paparan 3D terlalu perlahan pada peranti ini.', 'ralat'); tutup(); } }, hilang: function () { toast('Paparan 3D terhenti.', 'ralat'); tutup(); } });
      el.querySelector('.pj-muat').remove(); api.semasa = { x: x, enjin: en };
      if (!pindah) { masuk(false); return true; }
      /* pindah pejabat: papar bilik lama seketika, kemudian perabot baharu muncul */
      var y = { p: p, th: { t: lama, jawatan: x.th.jawatan }, kerusi: null, m: Object.assign({}, x.m, { tahap: lama, papan: { nilai: x.m.papan.nilai } }) };
      return teks(y).then(function (ok) { if (!ok || !en) { return false; } en.pasang(y.m, true); var b = el.querySelector('.pj-pindah'); b.innerHTML = '<span>' + (x.th.t > lama ? 'Kotak sudah dikemas. Anda berpindah ke pejabat baharu…' : 'Jawatan sudah berubah. Anda mengosongkan pejabat ini…') + '</span><button type="button" class="btn btn--sm btn--gold" data-pj="langkau">⏭️ Langkau</button>'; b.hidden = false; jamP = W.setTimeout(function () { masuk(false); }, 2600); return true; });
    }).catch(function () { tutup(); toast('Paparan 3D tidak dapat dimuat. Semak sambungan internet.', 'ralat'); return false; });
  }
  /** Kad kecil di Profil › Ringkasan. */
  function kad(p) {
    if (!p || p.tamat || !W.NusaDewan3D) { return ''; } var t = cuba(function () { return tahap(p).t; }, null); if (t === null) { return ''; }
    var l = dilihat(p), baru = l !== null && l !== t;
    return '<button type="button" class="pj-kad" data-pj-buka><span class="pj-kad__i" aria-hidden="true">' + BILIK[t].ikon + '</span><span><b>Pejabat Anda</b><small>' + BILIK[t].nama + '</small></span>' + (baru ? '<span class="badge badge--gold">Berpindah</span>' : '') + '<span class="pj-kad__b">Masuk (3D)</span></button>';
  }
  D.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-pj-buka]') : null; if (b) { buka(); } });
  var st = D.createElement('style');
  st.textContent = 'body.u3-buka{overflow:hidden}.pj{position:fixed;inset:0;z-index:190;display:flex;flex-direction:column;background:#FFE45C;color:var(--text,#111)}.pj [hidden]{display:none!important}.pj header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 14px;padding-top:calc(8px + env(safe-area-inset-top));background:var(--bg-elev-1,#fff);border-bottom:4px solid #111}.pj h2{margin:0;font-size:1.05rem;font-weight:800}' +
    '.pj-pentas{position:relative;flex:1;min-height:0;overflow:hidden}.pj-pentas canvas{display:block;width:100%;height:100%;touch-action:none}.pj-muat{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:#111}' +
    '.pj-info,.pj-pindah{position:absolute;left:12px;right:12px;bottom:12px;max-width:480px;margin:0 auto;background:var(--bg-elev-1,#fff);border:3px solid #111;border-radius:12px;padding:10px 13px;font-size:.88rem;display:flex;gap:10px;align-items:center;justify-content:space-between}.pj-info>div{display:grid;gap:2px}.pj-info>div>b{font-size:.98rem}.pj-info button,.pj-pindah button{flex:none}' +
    '.pj footer{background:var(--bg-elev-1,#fff);border-top:4px solid #111;padding:11px 14px;padding-bottom:calc(13px + env(safe-area-inset-bottom))}.pj-jaw{font-size:.84rem;font-weight:700;color:var(--red,#8a1022)}.pj h3{margin:0;font-size:1.2rem;font-weight:800;line-height:1.2}.pj-ket{margin:2px 0 4px;font-size:.9rem}.pj footer .note{margin:0;font-size:.78rem}.pj-papan{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}' +
    '.pj-kad{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 12px;padding:11px 14px;text-align:left;font:inherit;color:var(--text,#111);background:var(--bg-elev-1,#fff);border:3px solid var(--border,#111);border-radius:14px;box-shadow:4px 4px 0 var(--border,#111);cursor:pointer;min-height:60px}.pj-kad:active{transform:translate(2px,2px);box-shadow:2px 2px 0 var(--border,#111)}.pj-kad:focus-visible{outline:3px solid #2a4fc0;outline-offset:2px}.pj-kad__i{font-size:1.7rem}.pj-kad b,.pj-kad small{display:block}.pj-kad small{font-size:.84rem}.pj-kad__b{margin-left:auto;font-weight:800;font-size:.84rem;white-space:nowrap}';
  D.head.appendChild(st);
  var api = { WARNA: WARNA, kad: kad, buka: buka, tutup: tutup, tahap: tahap, data: data, muatBendera: muatBendera, uji: false, semasa: null };
  W.NusaPejabat3D = api;
})(window);
