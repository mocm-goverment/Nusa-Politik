/* ==========================================================================
   Nusa Politik — js/ikon.js   (v16.07)
   Set ikon komik (SVG sebaris 48x48) untuk tab utama; menggantikan emoji yang berbeza rupa pada setiap peranti.
   NusaIkon.svg(kod) -> HTML; <span data-ikon="kod"> dalam HTML statik diisi semasa dimuat. Hiasan sahaja (aria-hidden).
   Kelas warna: g garisan, p putih, k kuning, m merah, b biru, s kulit, d dakwat, r tanda merah.
   ========================================================================== */
(function (W) {
  'use strict';
  var D = W.document, P = {
    peta: '<path class="p" d="M5 12l12-5 14 5 12-5v29l-12 5-14-5-12 5z"/><path class="k" d="M17 7l14 5v29l-14-5z"/><path class="g" d="M17 7v29M31 12v29"/><path class="m" d="M31 7a7.5 7.5 0 0 1 7.5 7.5C38.5 20 31 28 31 28s-7.5-8-7.5-13.5A7.5 7.5 0 0 1 31 7z"/><circle class="d" cx="31" cy="14.5" r="2.4"/>',
    tindakan: '<path class="m" d="M28 4L9 27h12l-3 17 21-25H26z"/>',
    profil: '<path class="m" d="M6 43c0-10 7.5-16 18-16s18 6 18 16z"/><path class="p" d="M18 27.5l6 8 6-8"/><circle class="s" cx="24" cy="16.5" r="10.5"/><path class="d" d="M13.5 15.5C13 8 18 4 24 4s11 4 10.5 11.5C31 14 28 11.5 26.5 10c-3 3.5-8 5-13 5.5z"/>',
    pemilihan: '<path class="p" d="M16.5 5.5l17 2.2-2.5 19-17-2.2z"/><path class="r" d="M20 14.5l3.5 4 6-6.5"/><rect class="m" x="5" y="23" width="38" height="20" rx="3"/><path class="g w" d="M15 31h18"/>',
    mesyuarat: '<path class="k" d="M24.5 21.5h4.5l14.5 14.5-5 5L24 26.5z"/><path class="m" d="M10.5 18.5L22 7l12 12-11.5 11.5z"/><path class="g w" d="M8 16.5L20 4.5M20.5 33L36.5 17"/><rect class="p" x="4" y="37" width="20" height="6.5" rx="2"/>',
    dewan: '<path class="m" d="M24 4L44 16.5H4z"/><rect class="p" x="7" y="16.5" width="34" height="20"/><path class="g w" d="M14.5 17v19M24 17v19M33.5 17v19"/><rect class="k" x="4" y="36.5" width="40" height="7" rx="1.5"/>',
    istana: '<path class="g" d="M24 3v6"/><path class="k" d="M12 23c0-4 3-5.5 6-8 2.5-2 5-4 6-6.5 1 2.5 3.5 4.5 6 6.5 3 2.5 6 4 6 8z"/><rect class="p" x="5" y="23" width="38" height="20" rx="1.5"/><path class="m" d="M18.5 43V34a5.5 5.5 0 0 1 11 0v9z"/><path class="g w" d="M11.8 30.5v5M36.2 30.5v5"/>',
    kedutaan: '<circle class="b" cx="21" cy="27" r="16.5"/><path class="g" d="M4.5 27h33M21 10.5c-6 5-8 10-8 16.5s2 11.5 8 16.5M21 10.5c6 5 8 10 8 16.5s-2 11.5-8 16.5"/><path class="g" d="M33 4v19"/><path class="m" d="M33 4.5h12L41.5 9l3.5 4.5H33z"/>',
    pilihanraya: '<path class="k" d="M12.5 29L16 43h7l-3.5-13z"/><path class="p" d="M5 17.5h12v13H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z"/><path class="m" d="M17 17.5L37 6v36L17 30.5z"/><path class="g" d="M42.5 18.5c2 1.5 2.5 3.5 2.5 5.5s-.5 4-2.5 5.5"/>'
  };
  function svg(k) { return P[k] ? '<svg class="ik" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + P[k] + '</svg>' : ''; }
  function isi(akar) { Array.prototype.forEach.call((akar || D).querySelectorAll('[data-ikon]'), function (x) { if (!x.firstElementChild) { x.innerHTML = svg(x.getAttribute('data-ikon')); } }); }
  W.NusaIkon = { svg: svg, isi: isi, senarai: Object.keys(P) };
  if (D.readyState === 'loading') { D.addEventListener('DOMContentLoaded', function () { isi(); }); } else { isi(); }
})(window);
