/* ==========================================================================
   Nusa Politik — js/pentas-dunia-ui.js   (v16.63, maklum balas baris 196)
   Majlis pecah tanah dan perasmian projek, undian PBB dan ucapan PM: pentas 3D (tools/dewan3d/dunia.mjs) dengan kad pilihan di bawah.
   Tanpa WebGL atau jika enjin gagal dimuat: kad yang sama dipaparkan tanpa pentas. Peraturan: js/pentas-dunia.js.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, M = W.MyPolitikPentasDunia, S = W.MyPolitikSave, el = null, en = null; if (!M || !S) { return; }
  var BLOK = { asean: 'ASEAN', oic: 'Negara OIC', barat: 'Rakan Barat', timur: 'Rakan Asia Timur', semua: 'Semua blok', pop: 'Populariti', kedudukan: 'Kedudukan diplomatik' }, DIRI = { s: 'Sokong', b: 'Bantah', x: 'Berbelah bahagi' };
  var VOTE = { setuju: ['✅', 'Undi setuju'], kecuali: ['⚪', 'Berkecuali'], bantah: ['❌', 'Undi bantah'] }, TIND = { pujuk: ['🤝', 'Pujuk negara ASEAN', '+6 undi'], pinda: ['✏️', 'Pinda usul', 'Usul lebih lembut, lebih mudah lulus'], bawa: ['✈️', 'Bawa pulang rakyat dahulu', 'Populariti +3'] };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function U() { return W.NusaUI || {}; }
  function sk(s) { return '<span data-i18n-skip data-jenama-skip>' + esc(s) + '</span>'; }
  function tanda(n) { return (n > 0 ? '+' : '−') + Math.abs(n); }
  function kes(x) { return Object.keys(x || {}).filter(function (k) { return x[k]; }).map(function (k) { return '<span>' + BLOK[k] + '</span> <b data-i18n-skip class="' + (x[k] < 0 ? 'neg' : '') + '">' + tanda(x[k]) + '</b>'; }).join(' · '); }
  function toast(r) { if (U().toast) { U().toast(r.ok ? r.mesej : r.ralat, r.ok ? 'ok' : 'ralat'); } }
  function lukis() { if (U().render) { U().render(); } }
  function guna() { return !el && (!W.navigator.webdriver || !!W.__UJI_DUNIA__); }
  function matiPilihan() { try { return W.localStorage.getItem('nusa-gelaran-3d') === '0'; } catch (e) { return false; } }
  function adaGL() { try { var x = D.createElement('canvas').getContext('webgl2'), l = x && x.getExtension('WEBGL_lose_context'); if (l) { l.loseContext(); } return !!x; } catch (e) { return false; } }
  function kv(a, b) { return '<div class="kv"><span>' + a + '</span><b>' + b + '</b></div>'; }
  function meter(n, v) { return '<div class="pd3-m"><span><span>' + n + '</span><b data-i18n-skip>' + v + '%</b></span><i><i style="width:' + v + '%"></i></i></div>'; }
  function ops(a, ikon, nama, nota, kanan, mati) { return '<button type="button" class="pd3-o" data-pd3="' + a + '"' + (mati ? ' disabled' : '') + '><i aria-hidden="true">' + ikon + '</i><span><b>' + nama + '</b>' + (nota ? '<small>' + nota + '</small>' : '') + '</span>' + (kanan ? '<em>' + kanan + '</em>' : '') + '</button>'; }
  function tutup() { if (en) { en.mati(); en = null; } api.semasa = null; if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka'); }

  /** Buka pentas. o = { data, tajuk, kad(papar) , tindak(a, papar, habis) }. Pulangan: Promise<nilai habis()>; undefined jika ditutup. */
  function pentas(o) {
    if (!guna()) { return Promise.resolve(undefined); } var p = S.loadPlayer();
    el = D.createElement('div'); el.className = 'g3 pd3'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', o.tajuk);
    el.innerHTML = '<div class="g3-pentas"><canvas role="img" aria-label="Pentas 3D"></canvas><p class="g3-muat">Memuatkan paparan 3D…</p><div class="g3-tajuk">' + o.kepala + '</div><button type="button" class="btn btn--sm btn--gold g3-langkau" data-pd3="langkau">⏭️ Langkau</button><div class="pd3-kad" role="status" hidden></div></div>';
    D.body.appendChild(el); D.body.classList.add('u3-buka'); var q = function (s) { return el && el.querySelector(s); }; q('.g3-langkau').focus();
    return new Promise(function (selesai) {
      var tamat = false; function habis(v) { if (tamat) { return; } tamat = true; D.removeEventListener('keydown', kunci, true); tutup(); selesai(v); }
      function papar(h) { var k = q('.pd3-kad'); if (!k) { return; } k.innerHTML = h; k.hidden = false; k.scrollTop = 0; q('.g3-langkau').hidden = true; var f = k.querySelector('button:not([disabled])'); if (f) { f.focus({ preventScroll: true }); } }
      function kunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); if (en && q('.pd3-kad').hidden) { en.langkau(); } else { habis(undefined); } } }
      D.addEventListener('keydown', kunci, true);
      el.addEventListener('click', function (ev) {
        var b = ev.target.closest ? ev.target.closest('[data-pd3]') : null, a = b && !b.disabled && b.getAttribute('data-pd3'); if (!a) { return; }
        if (a === 'langkau') { if (en) { en.langkau(); } else { papar(o.kad()); } } else if (a === 'tutup') { habis(undefined); }
        else if (a === 'gambar') { if (en) { var u = D.createElement('a'); u.href = en.gambar(); u.download = 'nusa-politik-' + o.data.jenis + '.jpg'; D.body.appendChild(u); u.click(); u.remove(); } } else { o.tindak(a, papar, habis, en); }
      });
      function rata() { if (!el) { return; } el.classList.add('is-rata'); var m = q('.g3-muat'); if (m) { m.remove(); } papar(o.kad()); }
      if (matiPilihan() || !W.NusaDewan3D || !W.NusaPejabat3D || !adaGL()) { rata(); return; }
      W.NusaDewan3D.muat().then(function (E) {
        if (!el || tamat) { return; } if (!E.buatDunia) { rata(); return; } var me = W.NusaPejabat3D.data(p).m.saya, jan = /^p/i.test(String((p.demografik && p.demografik.jantina) || p.jantina || 'L')), bukan = /^(DAP|MCA|MIC|PPP|SUPP|LDP|PSM|UPKO|PBRS|PBS|PRS|PDP)$/.test(p.parti || '');
        en = E.buatDunia({ kanvas: q('canvas'), bekas: q('.g3-pentas'), sorak: function () { try { W.MyPolitikSFX.sorak(); } catch (e) { /* tiada bunyi */ } }, kad: function () { if (el && q('.pd3-kad').hidden) { papar(o.kad()); } }, perlahan: function () { if (!api.uji && en) { en.langkau(); } }, hilang: function () { if (en) { en.mati(); en = null; } rata(); } });
        en.pasang(Object.assign({ saya: { kulit: me.kulit || 0, jan: jan, tudung: jan && me.tudung ? '#e8a0b4' : null, songkok: !jan && !bukan } }, o.data)); var m = q('.g3-muat'); if (m) { m.remove(); } api.semasa = en;
      }).catch(rata);
    });
  }

  /* ---------- 1. majlis projek ---------- */
  function T(s) { var I = W.MyPolitikI18n; try { return I && I.getLanguage() === 'EN' ? I.terjemah(s) || s : s; } catch (e) { return s; } }
  function majlis(jenis, id) {
    var p = S.loadPlayer(), m = M.majlis(p, jenis, id); if (!m || !guna()) { return Promise.resolve(); } var pc = jenis === 'pecah';
    return pentas({ tajuk: pc ? 'Majlis pecah tanah' : 'Majlis perasmian', kepala: m.ikon + ' <span>' + (pc ? 'Majlis pecah tanah' : 'Majlis perasmian') + '</span>', data: { jenis: jenis, id: id, tajuk: T(pc ? 'MAJLIS PECAH TANAH' : 'MAJLIS PERASMIAN'), nama: T(m.nama) },
      kad: function () {
        return '<h3><span>' + esc(m.nama) + '</span></h3>' + (pc ? kv('Tempoh', '<span>' + m.bulan + ' bulan</span>') + (m.kos ? kv('Kos projek', '<span>' + m.kos + '</span>') : '') : '') + '<h4>' + (pc ? 'Skala majlis' : 'Siapa memotong reben?') + '</h4>' + m.pilihan.map(function (c) {
          var n = c.pop ? '<span>Populariti +' + c.pop + '</span>' + (c.risiko ? ' · <span>risiko dikritik membazir</span>' : '') : c.setia ? '<span>' + (m.pm ? 'Kesetiaan Kabinet +' : 'Sokongan AJK +') + c.setia + '</span>' : c.reputasi ? '<span>Reputasi +' + c.reputasi + '</span>' : '<span>Tiada kesan tambahan</span>';
          return ops('pilih:' + c.id, c.ikon, c.nama, n, pc ? '<span data-i18n-skip>' + (c.ap || 0) + ' AP</span>' : '', !!c.sebab);
        }).join('') + '<div class="pd3-b"><button type="button" class="btn btn--sm" data-pd3="gambar">📷 <span>Simpan gambar</span></button></div>';
      },
      tindak: function (a, papar, habis) { var r = M.adakan(jenis, id, a.split(':')[1]); toast(r); habis(r); } }).then(function (v) { lukis(); return v; });
  }

  /* ---------- 2. undian PBB ---------- */
  function kadUndi(r) {
    var k = r.konflik, g = kes(r.kesan); return '<h3>' + (r.lulus ? '✅ <span>Usul diluluskan</span>' : '❌ <span>Usul gagal</span>') + '</h3><p class="note"><span>' + esc(r.usul) + '</span></p><div class="pd3-3"><div><small>Undi setuju</small><b data-i18n-skip>' + k.kira.s + '</b></div><div><small>Undi bantah</small><b data-i18n-skip>' + k.kira.b + '</b></div><div><small>Berkecuali</small><b data-i18n-skip>' + k.kira.k + '</b></div></div>' +
      kv('Undi Malaysia', VOTE[k.undi][0] + ' <span>' + VOTE[k.undi][1] + '</span>') + kv('Ketegangan dunia', sk(k.teg0 + ' → ' + k.teg)) + kv('Perang', k.reda ? '<span>Dijangka tamat bulan depan</span>' : '<span>Berlarutan</span>') + (g ? '<h4>Kesan pada Malaysia</h4><p class="pd3-k">' + g + '</p>' : '') + '<button type="button" class="btn btn--primary btn--block" data-pd3="tutup">Teruskan</button>';
  }
  function undi(v) {
    var c = M.ringkasan(S.loadPlayer()).konflik, r = M.undi(v); if (W.MyPolitikUndo) { W.MyPolitikUndo.rawak(); } if (!r.ok) { toast(r); return Promise.resolve(r); } r.usul = c.usul;
    if (!guna()) { toast(r); lukis(); return Promise.resolve(r); }
    return pentas({ tajuk: 'Undian di PBB', kepala: '🗳️ <span>Undian di PBB</span>', data: { jenis: 'undi', kira: r.konflik.kira }, kad: function () { return kadUndi(r); }, tindak: function () { /* tiada */ } }).then(function () { lukis(); return r; });
  }

  /* ---------- 3. ucapan PM ---------- */
  function ucapan() {
    var p = S.loadPlayer(), L = W.MyPolitikLegasiPM, sebab = L.ringkasan(p).sebabPBB; if (sebab || (Number(p.ap) || 0) < L.CONFIG.PBB.ap) { toast({ ok: false, ralat: sebab || 'AP tidak mencukupi.' }); return Promise.resolve(); } var l = [];
    if (!guna()) { var r0 = L.ucapPBB(); toast(r0); lukis(); return Promise.resolve(r0); }
    function soal() { var i = l.length, u = M.UCAP[i]; return '<div class="pd3-h"><h3>🎙️ <span>Ucapan PM</span></h3><b data-i18n-skip>' + (i + 1) + ' / 3</b></div>' + meter('Tepukan dewan', M.tepukan(p, l)) + '<h4>' + u.soal + '</h4>' + u.pilihan.map(function (c) { return ops('ucap:' + c.id, c.ikon, c.nama, kes(c.kesan) || '<span>Tiada kesan tambahan</span>'); }).join(''); }
    return pentas({ tajuk: 'Ucapan PM di PBB', kepala: '🌐 <span>Perhimpunan Agung PBB</span>', data: { jenis: 'ucap' }, kad: soal, tindak: function (a, papar, habis, e) {
      l.push(a.split(':')[1]); if (e) { e.sorak(); } if (l.length < 3) { papar(soal()); return; } var r = M.ucap(l); if (!r.ok) { toast(r); habis(r); return; }
      papar('<h3>👏 <span>' + r.mesej + '</span></h3>' + meter('Tepukan dewan', r.tepuk) + '<h4>Kesan pada Malaysia</h4><p class="pd3-k">' + kes(Object.assign({}, r.kesan, { kedudukan: (r.kesan.kedudukan || 0) + L.CONFIG.PBB.kedudukan, semua: (r.kesan.semua || 0) + L.CONFIG.PBB.semua })) + ' · <span>Reputasi +1</span></p><div class="pd3-b"><button type="button" class="btn btn--sm" data-pd3="gambar">📷 <span>Simpan gambar</span></button><button type="button" class="btn btn--primary btn--sm" data-pd3="tutup">Teruskan</button></div>');
    } }).then(function () { lukis(); });
  }

  /* ---------- kad konflik (Pejabat PM › Dunia, Wisma Putra) ---------- */
  function kad(p) {
    var r = M.ringkasan(p), k = r.konflik, h = '<h3 class="mof-h">🕊️ <span>Konflik dunia dan PBB</span></h3>'; if (!r.peranan) { return ''; }
    if (!k) { h += '<p class="note">Tiada perang antarabangsa sekarang. PBB akan memanggil Malaysia mengundi apabila ada usul baharu.</p>'; }
    else {
      h += '<div class="um-l pd-l"><b><span>Perang antara</span> ' + sk(k.a) + ' <span>dan</span> ' + sk(k.b) + '</b><p>' + k.ikon + ' <span>' + esc(k.usul) + '</span></p><small><span>Dibawa oleh</span> ' + sk(k.bawa) + '</small></div>' + meter('Ketegangan dunia', k.teg);
      if (k.undi) { h += kv('Undi Malaysia', k.abai ? '<span>Tidak mengundi</span>' : VOTE[k.undi][0] + ' <span>' + VOTE[k.undi][1] + '</span>') + kv('Usul', k.lulus ? '<span>Lulus</span>' : '<span>Gagal</span>') + kv('Perang', k.reda ? '<span>Dijangka tamat bulan depan</span>' : '<span>Berlarutan</span>') + '<p class="note">Selagi perang berlarutan: Dagangan −1 sebulan dan harga barang naik.</p>'; }
      else {
        h += kv('Rakyat Malaysia di sana', k.buat.bawa ? '<span>Sudah pulang</span>' : sk(k.rakyat)) + kv('Masa untuk mengundi', '<span>' + k.baki + ' bulan</span>') + '<h4 class="pd-h">Pendirian blok</h4><p class="pd3-k">' + ['asean', 'oic', 'barat', 'timur'].map(function (b) { return '<span>' + BLOK[b] + '</span>: <b><span>' + DIRI[k.pendirian[b]] + '</span></b>'; }).join(' · ') + '</p>' +
          '<h4 class="pd-h">Sebelum mengundi</h4>' + ['pujuk', 'pinda', 'bawa'].map(function (z) { var t = TIND[z], e = k.semak[z]; return '<button type="button" class="pd3-o" data-pd="buat:' + z + '"' + (e ? ' disabled title="' + esc(e) + '"' : '') + '><i aria-hidden="true">' + t[0] + '</i><span><b>' + t[1] + '</b><small>' + (k.buat[z] ? 'Sudah dibuat.' : t[2]) + '</small></span><em data-i18n-skip>' + (k.buat[z] ? '✓' : M.CONFIG[z.toUpperCase()].ap + ' AP') + '</em></button>'; }).join('') +
          '<h4 class="pd-h">Undi Malaysia</h4>' + k.pilihan.map(function (c) { return '<button type="button" class="pd3-o" data-pd="undi:' + c.id + '"><i aria-hidden="true">' + VOTE[c.id][0] + '</i><span><b>' + VOTE[c.id][1] + '</b><small>' + kes(c.kesan) + '</small></span></button>'; }).join('') + '<p class="note">Usul lulus jika undi setuju sekurang-kurangnya dua kali ganda undi bantah. Undian ini muktamad.</p>';
      }
    }
    if (r.rekod.length) { h += '<details class="pg-det"><summary>📜 <span>Rekod undian Malaysia</span></summary>' + r.rekod.slice().reverse().map(function (z) { return kv(sk(z.tahun + ' · ' + z.a + ' / ' + z.b), VOTE[z.v][0] + ' <span>' + VOTE[z.v][1] + '</span> · ' + (z.lulus ? '<span>Lulus</span>' : '<span>Gagal</span>')); }).join('') + '</details>'; }
    return h + '<p class="note">⚠️ Negara dan perang ini rekaan, bukan kejadian sebenar.</p>';
  }
  D.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-pd]') : null; if (!b || b.disabled) { return; } var a = b.getAttribute('data-pd').split(':');
    if (a[0] === 'buat') { toast(M.tindak(a[1])); lukis(); } else if (a[0] === 'undi') { undi(a[1]); }
  });
  /** Selepas bulan baharu: rasmikan projek yang baru siap. */
  async function selepasBulan() { if (!guna()) { return; } var l = M.menungguRasmi(S.loadPlayer()); for (var i = 0; i < l.length; i++) { await majlis('siap', l[i].id); } }

  var st = D.createElement('style');
  st.textContent = '.pd3{background:#24465e}.pd3 canvas{touch-action:none}.pd3.is-rata canvas,.pd3.is-rata [data-pd3=gambar]{display:none}.pd3-kad{position:absolute;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));max-width:460px;max-height:52%;overflow:auto;margin:0 auto;background:var(--bg-elev-1,#fff);color:var(--text,#111);border:4px solid #111;border-radius:18px;padding:12px 14px;box-shadow:6px 6px 0 #111}.pd3.is-rata .pd3-kad{bottom:auto;top:90px;max-height:calc(100% - 110px)}.pd3-kad h3{margin:0 0 4px;font-size:1.05rem}.pd3-kad h4,.pd-h{margin:10px 0 2px;font-size:.92rem}' +
    '.pd3-o{display:flex;width:100%;align-items:center;gap:10px;margin-top:7px;min-height:48px;padding:6px 11px;text-align:left;background:var(--bg-elev-1,#fff);color:var(--text,#111);border:2.5px solid var(--border,#111);border-radius:11px;font:inherit;cursor:pointer}.pd3-o:hover:not(:disabled),.pd3-o:focus-visible{background:#FFF1A8;color:#111}.pd3-o:hover:not(:disabled) small,.pd3-o:focus-visible small{color:#333}.pd3-o:disabled{opacity:.6;cursor:not-allowed}.pd3-o>i{font-style:normal;font-size:1.25rem}.pd3-o>span{flex:1;min-width:0}.pd3-o b{display:block;line-height:1.25}.pd3-o small{display:block;font-size:.8rem;color:var(--text-muted,#444)}.pd3-o small b{display:inline}.pd3-o em{font-style:normal;font-weight:800;white-space:nowrap;font-size:.86rem}' +
    '.pd3-b{display:flex;gap:8px;justify-content:center;margin-top:10px;flex-wrap:wrap}.pd3-k{margin:2px 0 8px;font-size:.88rem}.pd3-h{display:flex;justify-content:space-between;align-items:baseline}.pd3-3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0}.pd3-3>div{border:2px solid var(--border,#111);border-radius:10px;text-align:center;padding:3px}.pd3-3 small{display:block;font-size:.78rem}.pd3-3 b{font-size:1.25rem;font-variant-numeric:tabular-nums}.pd3-m{margin:7px 0;font-size:.88rem;font-weight:700}.pd3-m>span{display:flex;justify-content:space-between}.pd3-m>i{display:block;height:12px;border:2px solid var(--border,#111);border-radius:7px;overflow:hidden;background:var(--bg-elev-2,#eee)}.pd3-m>i>i{display:block;height:100%;background:#F2B705}.pd-l p{margin:4px 0}' +
    '@media(min-width:900px){.pd3-kad{left:auto;right:24px;bottom:24px;width:420px;max-height:calc(100% - 120px)}}'; D.head.appendChild(st);
  var api = { majlis: majlis, undi: undi, ucapan: ucapan, kad: function (p) { try { return kad(p); } catch (e) { return ''; } }, selepasBulan: selepasBulan, guna: guna, uji: false, semasa: null };
  W.NusaPentasDunia = api;
})(window);
