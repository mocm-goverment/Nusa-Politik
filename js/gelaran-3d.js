/* ==========================================================================
   Nusa Politik — js/gelaran-3d.js   (v16.06)
   Istiadat pengurniaan gelaran 3D (maklum balas baris 98): dimainkan apabila js/gelaran.js mengurniakan gelaran (Datuk, Dato', Tan Sri, Tun,
   gelaran negeri). Paparan sahaja; gelaran sudah disimpan. Pingat (Pingat Khidmat dan seumpamanya) kekal notis biasa.
   Gagal dimuat, tiada WebGL atau dimatikan: main() memulangkan false dan notis biasa dipaparkan. Enjin: tools/dewan3d/gelaran.mjs.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, KUNCI = 'nusa-gelaran-3d', S = W.MyPolitikSave, el = null, en = null, gl = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mati() { try { return W.localStorage.getItem(KUNCI) === '0'; } catch (e) { return false; } }
  function simpan(v) { try { if (v) { W.localStorage.removeItem(KUNCI); } else { W.localStorage.setItem(KUNCI, '0'); } } catch (e) { /* abai */ } }
  function adaGL() { if (gl === null) { try { var x = D.createElement('canvas').getContext('webgl2'); gl = !!x; var l = x && x.getExtension('WEBGL_lose_context'); if (l) { l.loseContext(); } } catch (e) { gl = false; } } return gl; }
  function tutup() { if (en) { en.mati(); en = null; } if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka'); }
  /** k = { nama, negeri|null, aras 0-3, reputasi, dulu, kini (awalan nama) }. Pulangan: Promise<true jika dipaparkan>. */
  function main(k) {
    var p = S.loadPlayer(); if (!p || el || mati() || !W.NusaDewan3D || !W.NusaPejabat3D || !adaGL()) { return Promise.resolve(false); }
    var tukar = k.kini !== k.dulu, kes = String(k.kini || '').trim();
    el = D.createElement('div'); el.className = 'g3'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Istiadat Pengurniaan');
    el.innerHTML = '<div class="g3-pentas"><canvas role="img" aria-label="Istiadat pengurniaan gelaran 3D"></canvas><p class="g3-muat">Memuatkan paparan 3D…</p><div class="g3-tajuk"><span>Istiadat Pengurniaan</span> · <span>' + (k.negeri ? esc(k.negeri) : 'Persekutuan') + '</span></div><button type="button" class="btn btn--sm btn--gold g3-langkau" data-g3="langkau">⏭️ Langkau</button>' +
      '<div class="g3-kad g3-a' + k.aras + '" role="status" hidden><small>' + (k.negeri ? '<span>Dikurniakan oleh negeri</span> <span data-i18n-skip>' + esc(k.negeri) + '</span>' : 'Dikurniakan di peringkat Persekutuan') + '</small>' + (tukar ? '<div class="g3-dulu" data-i18n-skip data-jenama-skip>' + esc((k.dulu || '') + p.nama) + '</div>' : '') +
      '<div><span class="g3-gel" data-i18n-skip>' + esc(k.nama) + '</span></div><b class="g3-nama" data-i18n-skip data-jenama-skip>' + esc((kes ? kes + ' ' : '') + p.nama) + '</b>' + (k.reputasi ? '<div class="g3-rep"><span>Reputasi +' + k.reputasi + '</span></div>' : '<div style="height:10px"></div>') + (tukar ? '' : '<p class="g3-nota">Nama pada profil tidak berubah. Pilih Gelaran Utama di tab Tindakan.</p>') + '<button type="button" class="btn btn--primary btn--block" data-g3="terus">Teruskan</button></div></div>';
    if (k.grad) {                                                          // v16.53 (baris 165): majlis konvokesyen
      el.setAttribute('aria-label', 'Majlis Konvokesyen'); el.querySelector('canvas').setAttribute('aria-label', 'Majlis konvokesyen 3D'); el.querySelector('.g3-tajuk').innerHTML = '🎓 <span>Majlis Konvokesyen</span>'; var gd = k.grad;
      el.querySelector('.g3-kad').innerHTML = '<small data-i18n-skip>' + esc(gd.uni) + '</small><div><span class="g3-gel" style="font-size:1.25rem">' + esc(GRED[gd.tahap][1]) + '</span></div><b class="g3-nama" data-i18n-skip data-jenama-skip>' + esc(k.kini + p.nama) + '</b><p class="g3-nota" style="margin:4px 0 0"><span>' + esc(gd.kursus) + '</span></p><div class="g3-rep">' + (gd.pngk ? '<span data-i18n-skip>' + (gd.en ? 'CGPA ' : 'PNGK ') + gd.pngk.toFixed(2) + '</span> ' : '') + (gd.reputasi ? '<span>Reputasi +' + gd.reputasi + '</span>' : '') + '</div><button type="button" class="btn btn--primary btn--block" data-g3="terus">Teruskan</button>';
    }
    D.body.appendChild(el); D.body.classList.add('u3-buka'); var q = function (s) { return el.querySelector(s); }; q('.g3-langkau').focus();
    return new Promise(function (selesai) {
      var tamat = false; function habis(v) { if (tamat) { return; } tamat = true; D.removeEventListener('keydown', kunci, true); tutup(); selesai(v); }
      function kadKeluar() { if (!el) { return; } q('.g3-kad').hidden = false; q('.g3-langkau').hidden = true; q('[data-g3="terus"]').focus({ preventScroll: true }); }
      function kunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); if (!q('.g3-kad').hidden) { habis(true); } else if (en) { en.langkau(); } else { habis(false); } } }
      D.addEventListener('keydown', kunci, true);
      el.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-g3]') : null; if (!b) { return; } if (b.getAttribute('data-g3') === 'terus') { habis(true); } else if (en) { en.langkau(); } else { habis(false); } });
      W.NusaDewan3D.muat().then(function (E) {
        if (!el) { return; } var me = W.NusaPejabat3D.data(p).m.saya, jan = /^p/i.test(String((p.demografik && p.demografik.jantina) || p.jantina || 'L'));
        en = E.buatGelaran({ kanvas: q('canvas'), bekas: q('.g3-pentas'), tepuk: function () { try { W.MyPolitikSFX.sorak(); } catch (e) { /* tiada bunyi */ } }, kad: kadKeluar,
          perlahan: function () { if (!api.uji) { simpan(false); en.langkau(); } }, hilang: function () { habis(!q('.g3-kad').hidden); } });
        en.pasang({ graduan: !!k.grad, tahap: Math.max(0, Math.min(3, k.aras)), saya: { jan: jan, tudung: me.tudung, rambut: me.rambut, panjang: me.panjang, kulit: me.kulit, songkok: !k.grad && !jan && !/^(DAP|MCA|MIC|PPP|SUPP|LDP|PSM|UPKO|PBRS|PBS)$/.test(p.parti || '') } });
        q('.g3-muat').remove(); api.semasa = en;
      }).catch(function () { habis(false); });
    });
  }
  var GRED = { diploma: [0, 'Diploma'], ijazah: [1, 'Ijazah Sarjana Muda'], sarjana: [2, 'Ijazah Sarjana'], phd: [3, 'Doktor Falsafah'] };
  /** g = { tahap:'diploma'|'ijazah'|'sarjana'|'phd', kursus, uni, pngk|null, reputasi }. Pulangan seperti main(). */
  function konvo(g) { if (!GRED[g.tahap]) { return Promise.resolve(false); } var G = W.MyPolitikGelaran, p = S.loadPlayer(), aw = G && G.awalan ? G.awalan(p) : '', I = W.MyPolitikI18n; g.en = !!(I && I.getLanguage && I.getLanguage() === 'EN'); return main({ grad: g, aras: GRED[g.tahap][0], negeri: null, nama: '', dulu: aw, kini: aw, reputasi: 0 }); }
  function togol() { var h = !mati(); return adaGL() ? '<p style="margin:4px 0 6px"><button type="button" class="btn btn--sm btn--ghost" data-g3-togol aria-pressed="' + h + '">' + (h ? '🎖️ Animasi istiadat: hidup' : '🎖️ Animasi istiadat: mati') + '</button></p>' : ''; }
  D.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-g3-togol]') : null; if (b) { simpan(mati()); if (W.NusaUI && W.NusaUI.render) { W.NusaUI.render(); } } });
  var st = D.createElement('style');
  st.textContent = '.g3{position:fixed;inset:0;z-index:410;background:#7a1326;color:#111}.g3 [hidden]{display:none!important}.g3-pentas{position:absolute;inset:0;overflow:hidden}.g3-pentas canvas{display:block;width:100%;height:100%}.g3-muat{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:#fff}' +
    '.g3-tajuk{position:absolute;left:12px;top:calc(12px + env(safe-area-inset-top));background:#fff;border:3px solid #111;border-radius:11px;padding:5px 11px;font-weight:800;font-size:.86rem}.g3-langkau{position:absolute;right:12px;bottom:calc(14px + env(safe-area-inset-bottom))}' +
    '.g3-kad{position:absolute;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));max-width:460px;margin:0 auto;background:#fff;border:4px solid #111;border-radius:18px;padding:14px 16px;text-align:center;box-shadow:6px 6px 0 #111;animation:g3naik .45s cubic-bezier(.2,1.5,.4,1)}.g3-a1,.g3-a2{background:#FFF4B8}.g3-a3{background:#FFE45C}' +
    '.g3-kad small{display:block;font-size:.84rem}.g3-dulu{font-size:.92rem;text-decoration:line-through;color:#4c4c4c;overflow-wrap:anywhere}.g3-gel{display:inline-block;margin:6px 0 3px;padding:2px 16px;background:#D0021B;color:#fff;border:3px solid #111;border-radius:10px;font-weight:800;font-size:1.8rem;line-height:1.25;transform:rotate(-2deg);animation:g3cop .5s .25s both}.g3-nama{display:block;font-size:1.25rem;font-weight:800;line-height:1.25;overflow-wrap:anywhere}' +
    '.g3-rep span{display:inline-block;margin:7px 0 10px;border:2px solid #111;border-radius:999px;padding:1px 11px;font-weight:700;font-size:.82rem;background:#d8f5e3;color:#111}.g3-nota{margin:0 0 10px;font-size:.84rem;color:#111}' +
    '@keyframes g3naik{from{transform:translateY(60px) scale(.9);opacity:0}}@keyframes g3cop{0%{transform:scale(2.4) rotate(-8deg);opacity:0}60%{transform:scale(.94) rotate(-2deg);opacity:1}100%{transform:rotate(-2deg)}}@media(prefers-reduced-motion:reduce){.g3-kad,.g3-gel{animation:none}}';
  D.head.appendChild(st);
  var api = { main: main, konvo: konvo, togol: togol, uji: false, semasa: null };
  W.NusaGelaran3D = api;
})(window);
