/* ==========================================================================
   Nusa Politik — js/kahwin-3d.js   (v16.58)
   Majlis persandingan 3D selepas pemain berkahwin (maklum balas baris 193, mockup dipersetujui). Paparan sahaja; perkahwinan sudah disimpan.
   Pakaian dan hiasan ikut kaum watak (gambaran umum). Boleh dipusing selepas bersanding, dilangkau, dan disimpan sebagai gambar.
   Gagal dimuat atau tiada WebGL: main() memulangkan false. Enjin: tools/dewan3d/kahwin.mjs. Gaya: js/gelaran-3d.js (.g3).
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave, el = null, en = null;
  var TEMA = { melayu: 'melayu', cina: 'cina', india: 'india', dayak: 'dayak', iban: 'dayak', kdm: 'kdm', kadazan: 'kdm' }, SKALA = { akad: 0, kampung: 1, besar: 2 };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mati() { try { return W.localStorage.getItem('nusa-gelaran-3d') === '0'; } catch (e) { return false; } }
  function adaGL() { try { var x = D.createElement('canvas').getContext('webgl2'), l = x && x.getExtension('WEBGL_lose_context'); if (l) { l.loseContext(); } return !!x; } catch (e) { return false; } }
  function tutup() { if (en) { en.mati(); en = null; } api.semasa = null; if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka'); }
  function data(p, k) {
    var K = W.MyPolitikKeluarga, kk = K.getK(p), kaum = kk.kaum || K.kaumKeluarga(p), tema = TEMA[kaum] || 'lain', jan = K.jantinaPemain ? K.jantinaPemain(p) === 'P' : k.pasangan.j === 'L', me = W.NusaPejabat3D.data(p).m.saya;
    var saya = { kulit: me.kulit || 0, rambut: me.rambut, tudung: tema === 'melayu' }, dia = { kulit: 2, rambut: '#1B1713', tudung: tema === 'melayu' };
    return { tema: tema, skala: SKALA[k.skala] || 0, L: Object.assign({}, jan ? dia : saya, { tudung: false }), P: jan ? saya : dia };
  }
  /** k = { pasangan:{nama,j}, skala:'akad'|'kampung'|'besar' }. Pulangan: Promise<true jika dipaparkan>. */
  function main(k) {
    var p = S.loadPlayer(); if (!p || el || mati() || !W.NusaDewan3D || !W.NusaPejabat3D || !adaGL()) { return Promise.resolve(false); }
    var m = data(p, k), MJ = W.MyPolitikKeluarga.CONFIG.MAJLIS[k.skala] || {};
    el = D.createElement('div'); el.className = 'g3 kw3'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Majlis perkahwinan');
    el.innerHTML = '<div class="g3-pentas"><canvas role="img" aria-label="Majlis persandingan 3D"></canvas><p class="g3-muat">Memuatkan paparan 3D…</p><div class="g3-tajuk">💍 <span>Majlis perkahwinan</span></div><button type="button" class="btn btn--sm btn--gold g3-langkau" data-kw="langkau">⏭️ Langkau</button>' +
      '<div class="g3-kad" role="status" hidden><small>' + (MJ.ikon || '') + ' <span>' + esc(MJ.nama || '') + '</span></small><div><span class="g3-gel" style="font-size:1.2rem">Selamat Pengantin Baru</span></div><b class="g3-nama" data-i18n-skip data-jenama-skip>' + esc(p.nama) + ' &amp; ' + esc(k.pasangan.nama) + '</b><p class="g3-nota" style="margin:4px 0 10px">Seret untuk memusing pandangan.</p><div class="kw3-b"><button type="button" class="btn btn--sm" data-kw="gambar">📷 <span>Simpan gambar</span></button><button type="button" class="btn btn--primary btn--sm" data-kw="terus">Teruskan</button></div></div></div>';
    D.body.appendChild(el); D.body.classList.add('u3-buka'); var q = function (s) { return el.querySelector(s); }; q('.g3-langkau').focus();
    return new Promise(function (selesai) {
      var tamat = false; function habis(v) { if (tamat) { return; } tamat = true; D.removeEventListener('keydown', kunci, true); tutup(); selesai(v); }
      function kunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); if (en && q('.g3-kad').hidden) { en.langkau(); } else { habis(true); } } }
      D.addEventListener('keydown', kunci, true);
      el.addEventListener('click', function (ev) {
        var b = ev.target.closest ? ev.target.closest('[data-kw]') : null, a = b && b.getAttribute('data-kw'); if (!a) { return; }
        if (a === 'terus') { habis(true); } else if (a === 'langkau') { if (en) { en.langkau(); } else { habis(false); } }
        else if (a === 'gambar' && en) { var u = D.createElement('a'); u.href = en.gambar(); u.download = 'majlis-perkahwinan.jpg'; D.body.appendChild(u); u.click(); u.remove(); }
      });
      W.NusaDewan3D.muat().then(function (E) {
        if (!el) { return; }
        en = E.buatKahwin({ kanvas: q('canvas'), bekas: q('.g3-pentas'), sorak: function () { try { W.MyPolitikSFX.sorak(); } catch (e) { /* tiada bunyi */ } }, kad: function () { if (el) { q('.g3-kad').hidden = false; q('.g3-langkau').hidden = true; q('[data-kw="terus"]').focus({ preventScroll: true }); } },
          perlahan: function () { if (!api.uji) { en.langkau(); } }, hilang: function () { habis(true); } });
        en.pasang(m); q('.g3-muat').remove(); api.semasa = en;
      }).catch(function () { habis(false); });
    });
  }
  var st = D.createElement('style'); st.textContent = '.kw3{background:#7a1631}.kw3 canvas{touch-action:none}.kw3-b{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}'; D.head.appendChild(st);
  var api = { main: main, data: data, uji: false, semasa: null };
  W.NusaKahwin3D = api;
})(window);
