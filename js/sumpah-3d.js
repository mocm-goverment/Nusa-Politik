/* ==========================================================================
   Nusa Politik — js/sumpah-3d.js   (v16.27)
   Istiadat angkat sumpah 3D selepas kerajaan dibentuk (PRU / PRN). Sekali setiap pilihan raya, untuk jawatan pemain sendiri:
     ketua  : PM, Menteri Besar, Ketua Menteri, Premier
     ramai  : Timbalan PM, Menteri, Timbalan Menteri, EXCO (bersama beberapa anggota lain)
     saksi  : wakil rakyat kerajaan tanpa jawatan: duduk menyaksikan ketua kerajaan mengangkat sumpah
   Paparan sahaja. Gagal dimuat, tiada WebGL atau animasi istiadat dimatikan (js/gelaran-3d.js): tiada apa-apa dipaparkan.
   Singgahsana kosong; panji ialah jalur warna rekaan. Enjin: tools/dewan3d/sumpah.mjs. State: p.pru.sumpah = 'tahun-bulan'.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, S = W.MyPolitikSave, el = null, en = null, BERAJA = /^(Johor|Kedah|Kelantan|Negeri Sembilan|Pahang|Perak|Perlis|Selangor|Terengganu)$/i;
  var WARNA = { Persekutuan: ['#F2C230', '#8f1d2c', [['#C8102E', '#ffffff', '#C8102E', '#ffffff'], ['#1f3a93', '#F2C230']]], Johor: ['#F2C230', '#1f3a93', [['#1f3a93', '#ffffff', '#C8102E']]], Kedah: ['#F2C230', '#a31621', [['#C8102E', '#F2C230', '#137a55']]], Kelantan: ['#F2C230', '#a31621', [['#C8102E', '#ffffff']]],
    Melaka: ['#dfe7f5', '#a31621', [['#1f3a93', '#F2C230'], ['#C8102E', '#ffffff']]], 'Negeri Sembilan': ['#F2C230', '#2b2b2b', [['#F2C230', '#C8102E', '#111111']]], Pahang: ['#F2C230', '#2b2b2b', [['#ffffff', '#111111']]], 'Pulau Pinang': ['#dfe7f5', '#2f6fae', [['#7fb2e5', '#ffffff', '#F2C230']]], Perak: ['#F2C230', '#3a3a3a', [['#ffffff', '#F2C230', '#111111']]],
    Perlis: ['#F2C230', '#1f3a93', [['#F2C230', '#1f3a93']]], Selangor: ['#F2C230', '#a31621', [['#C8102E', '#F2C230']]], Terengganu: ['#F2C230', '#2b2b2b', [['#ffffff', '#111111', '#ffffff']]], Sabah: ['#dfe7f5', '#1f3a93', [['#7fb2e5', '#ffffff', '#C8102E']]], Sarawak: ['#F2C230', '#7a1326', [['#F2C230', '#111111', '#C8102E']]] };
  var GAB = { BN: '#1F3C8F', PH: '#C41230', PN: '#0B6A4F', GPS: '#8A5A00', GRS: '#0B6673', BEBAS: '#555B66' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function mati() { try { return W.localStorage.getItem('nusa-gelaran-3d') === '0'; } catch (e) { return false; } }
  var gl = null; function adaGL() { if (gl === null) { try { var x = D.createElement('canvas').getContext('webgl2'); gl = !!x; var l = x && x.getExtension('WEBGL_lose_context'); if (l) { l.loseContext(); } } catch (e) { gl = false; } } return gl; }
  function namaNegeri(n) { var k = Object.keys(WARNA); for (var i = 1; i < k.length; i++) { if (k[i].toLowerCase() === String(n || '').toLowerCase()) { return k[i]; } } return null; }
  function gelar(p) { var G = W.MyPolitikGelaran; return (G && G.awalan ? G.awalan(p) : '') + p.nama; }

  /** Data istiadat bagi pilihan raya terkini, atau null. */
  function kira(p) {
    var P = W.MyPolitikPRU, KB = W.MyPolitikKabinet; if (!p || p.tamat || !P || !KB) { return null; }
    var pru = P.getPRU(p), kn = p.kerusiNasional, akhir = pru.riwayat && pru.riwayat[pru.riwayat.length - 1], kini = p.tahun + '-' + p.bulan; if (pru.aktif || P.nasionalTertunggak(p) || !akhir || akhir.tahun + '-' + akhir.bulan !== kini || pru.sumpah === kini) { return null; }
    var k = KB.getKabinet(p), lv = k.hasGovernmentRole ? k.roleLevel : '', st = P.semuaStatus ? P.semuaStatus(p) : [], mp = st.some(function (x) { return x.jenis === 'MP' && x.kerajaan; }), adun = st.some(function (x) { return x.jenis === 'ADUN' && x.kerajaan && !x.lain; });
    if (!lv && (k.lobi || k.mbTertunda)) { return null; }   // lobi belum selesai: tunggu
    var baru = lv && (Number(k.bulanBerjawatan) || 0) <= 0; if (lv && !baru) { return null; }
    var ng = namaNegeri(p.negeri), negeri = lv ? /^(EXCO_NEGERI|MENTERI_BESAR)$/.test(lv) : !mp && adun; if (!lv && !mp && !adun) { return null; } if (negeri && !ng) { return null; }
    var cara = /^(PERDANA_MENTERI|MENTERI_BESAR)$/.test(lv) ? 'ketua' : lv ? 'ramai' : 'saksi', label = negeri ? (KB.maklumatMB ? KB.maklumatMB(p).label : 'Menteri Besar') : 'Perdana Menteri', J = W.MyPolitikJemaah, pm = !negeri && J && J.senarai ? (J.senarai(p) || [])[0] : null;
    if (!negeri && !(kn && kn.kerajaan) && cara !== 'ketua') { return null; }
    return { kunci: kini, cara: cara, negeri: negeri ? ng : null, label: label, jawatan: lv ? (cara === 'ketua' ? label + (negeri ? ' ' + ng : ' Malaysia') : k.portfolioName) : '', ketua: pm && pm.menteri ? pm.menteri : negeri && W.MyPolitikPemerintah ? W.MyPolitikPemerintah.kini(p).mb.nama : '', gabungan: !negeri && kn && kn.gabungan ? kn.gabungan : [] };
  }
  function tutup() { if (en) { en.mati(); en = null; } if (el) { el.remove(); el = null; } D.body.classList.remove('u3-buka'); }
  var SARI = [['Perarakan masuk', ''], ['Angkat sumpah', '“Saya bersumpah menunaikan kewajipan dengan jujur dan sepenuh kebolehan.”'], ['Tandatangan watikah', ''], ['Istiadat selesai', '']];
  /** Main istiadat. Pulangan: Promise<true jika dipaparkan>. */
  function main(x) {
    var p = S.loadPlayer(); if (!p || el || mati() || !W.NusaDewan3D || !W.NusaPejabat3D || !adaGL()) { return Promise.resolve(false); }
    var w = WARNA[x.negeri || 'Persekutuan'], beraja = !x.negeri || BERAJA.test(x.negeri), saksi = x.cara === 'saksi', tajuk = saksi ? 'Kerajaan dibentuk' : 'Tahniah!';
    el = D.createElement('div'); el.className = 'g3 s3'; el.style.background = w[1]; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Istiadat Angkat Sumpah');
    el.innerHTML = '<div class="g3-pentas"><canvas role="img" aria-label="Istiadat angkat sumpah 3D"></canvas><p class="g3-muat">Memuatkan paparan 3D…</p><div class="g3-tajuk"><span>Istiadat Angkat Sumpah</span> · <span>' + (x.negeri ? esc(x.negeri) : 'Persekutuan') + '</span></div><div class="s3-sari" aria-live="polite" hidden></div><button type="button" class="btn btn--sm btn--gold g3-langkau" data-s3="langkau">⏭️ Langkau</button>' +
      '<div class="g3-kad g3-a1" role="status" hidden><small>' + tajuk + '</small><div><span class="g3-gel s3-jwt">' + esc(saksi ? x.label : x.jawatan) + '</span></div><b class="g3-nama" data-i18n-skip data-jenama-skip>' + esc(saksi ? x.ketua || '' : gelar(p)) + '</b><p class="g3-nota">' + (saksi ? 'Anda menyaksikan istiadat bersama wakil rakyat kerajaan.' : beraja ? 'Watikah pelantikan diterima di hadapan singgahsana.' : 'Watikah pelantikan diterima di hadapan Tuan Yang Terutama.') + '</p><button type="button" class="btn btn--primary btn--block" data-s3="terus">Teruskan</button></div></div>';
    D.body.appendChild(el); D.body.classList.add('u3-buka'); var q = function (s) { return el.querySelector(s); }; q('.g3-langkau').focus();
    return new Promise(function (selesai) {
      var tamat = false; function habis(v) { if (tamat) { return; } tamat = true; D.removeEventListener('keydown', kunci, true); tutup(); selesai(v); }
      function kadKeluar() { if (!el) { return; } q('.g3-kad').hidden = false; q('.g3-langkau').hidden = true; q('.s3-sari').hidden = true; q('[data-s3="terus"]').focus({ preventScroll: true }); }
      function kunci(ev) { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); if (!q('.g3-kad').hidden) { habis(true); } else if (en) { en.langkau(); } else { habis(false); } } }
      D.addEventListener('keydown', kunci, true);
      el.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('[data-s3]') : null; if (!b) { return; } if (b.getAttribute('data-s3') === 'terus') { habis(true); } else if (en) { en.langkau(); } else { habis(false); } });
      W.NusaDewan3D.muat().then(function (E) {
        if (!el) { return; } var me = W.NusaPejabat3D.data(p).m.saya, jan = /^p/i.test(String((p.demografik && p.demografik.jantina) || p.jantina || 'L')), bukan = /^(DAP|MCA|MIC|PPP|SUPP|LDP|PSM|UPKO|PBRS|PBS)$/.test(p.parti || ''), kj = / binti | a\/p /i.test(x.ketua);
        en = E.buatSumpah({ kanvas: q('canvas'), bekas: q('.g3-pentas'), tepuk: function () { try { W.MyPolitikSFX.sorak(); } catch (e) { /* tiada bunyi */ } }, kad: kadKeluar,
          babak: function (n) { var s = el && q('.s3-sari'); if (!s) { return; } s.hidden = false; s.innerHTML = '<b>' + SARI[n][0] + '</b>' + (SARI[n][1] ? '<span>' + SARI[n][1] + '</span>' : ''); },
          perlahan: function () { if (!api.uji) { en.langkau(); } }, hilang: function () { habis(!q('.g3-kad').hidden); } });
        en.pasang({ cara: x.cara, w1: w[0], w2: w[1], panji: w[2], takhta: beraja, rakan: [GAB[W.MyPolitikWakil ? W.MyPolitikWakil.labelGab(p) : 'BN'] || '#1F3C8F'].concat(x.gabungan.map(function (g) { return GAB[g] || '#555B66'; })),
          saya: { jan: jan, tudung: me.tudung, rambut: me.rambut, panjang: me.panjang, kulit: me.kulit, songkok: !jan && !bukan }, ketua: { jan: kj, tudung: kj ? '#F2C230' : null, songkok: !kj && !/ a\/l /i.test(x.ketua), kulit: 1 } });
        q('.g3-muat').remove(); api.semasa = en;
      }).catch(function () { habis(false); });
    });
  }
  /** Dipanggil selepas keputusan, rundingan dan lobi selesai (js/pru-ui.js). */
  async function semak() {
    var p = S.loadPlayer(), x = kira(p); if (!x || el) { return false; } if (W.navigator.webdriver && !W.__UJI_SUMPAH__) { return false; }
    var pru = JSON.parse(JSON.stringify(W.MyPolitikPRU.getPRU(p))); pru.sumpah = x.kunci; S.applyEffects({}, { kiraTindakan: false, patch: { pru: pru } }); return main(x);
  }
  var st = D.createElement('style');
  st.textContent = '.s3-sari{position:absolute;left:12px;right:12px;bottom:calc(70px + env(safe-area-inset-bottom));max-width:460px;margin:0 auto;background:rgba(17,17,17,.88);color:#fff;border-radius:12px;padding:9px 13px;text-align:center;font-size:.9rem}.s3-sari b{display:block;color:#FFE45C;font-size:.82rem}.s3-sari span{display:block;margin-top:2px}.g3 .s3-jwt{font-size:1.25rem}';
  D.head.appendChild(st);
  var api = { main: main, semak: semak, kira: kira, uji: false, semasa: null }; W.NusaSumpah3D = api;
})(window);
