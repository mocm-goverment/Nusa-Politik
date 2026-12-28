/* ==========================================================================
   Nusa Politik — tools/dewan3d/kahwin.mjs   (v16.58)
   Enjin majlis persandingan 3D (dibina bersama enjin.mjs ke js/dewan-3d-enjin.js). Pengantin berarak, bersanding, kemudian pemain boleh memusing.
   Tiada teks. Data daripada js/kahwin-3d.js: m = { tema:'melayu'|'cina'|'india'|'dayak'|'kdm'|'lain', skala 0 akad | 1 kampung | 2 besar,
   L:{kulit,rambut}, P:{kulit,rambut,tudung(bool)} }. Pakaian dan hiasan ialah gambaran umum, bukan adat rasmi mana-mana kaum.
   ========================================================================== */
import * as T from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const INK = '#111111';

/** o = { kanvas, bekas, sorak(), kad(), perlahan(fps), hilang() } */
export function buatKahwin(o) {
const kanvas = o.kanvas, bekas = o.bekas, lembut = matchMedia('(prefers-reduced-motion: reduce)').matches; let mati = false, perlahan = 0;
const renderer = new T.WebGLRenderer({ canvas: kanvas, antialias: true, powerPreference: 'low-power' });
const penuh = Math.min(window.devicePixelRatio || 1, 2); let nisbah = penuh; renderer.setPixelRatio(nisbah);
const scene = new T.Scene(); const cam = new T.PerspectiveCamera(34, 1, .1, 300);
const hemi = new T.HemisphereLight(0xffffff, 0xd8b98a, 2.0); scene.add(hemi); const sun = new T.DirectionalLight(0xfff0c8, 1.7); sun.position.set(7, 12, 9); scene.add(sun); const lp = new T.DirectionalLight(0xffe2a0, 1.2); lp.position.set(0, 7, -14); scene.add(lp);
const grad = new T.DataTexture(new Uint8Array([120, 195, 255]), 3, 1, T.RedFormat); grad.needsUpdate = true;
const mW = new T.MeshToonMaterial({ vertexColors: true, gradientMap: grad }), mH = new T.MeshBasicMaterial({ color: INK, side: T.BackSide }), mN = new T.MeshBasicMaterial({ vertexColors: true });
/* ---- pembina (sama seperti enjin pejabat) ---- */
let P = null; const E = .05, M = new T.Matrix4(), Q = new T.Quaternion(), EU = new T.Euler(), V = new T.Vector3(), S1 = new T.Vector3(1, 1, 1);
function warna(g, c) { const k = new T.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } g.setAttribute('color', new T.BufferAttribute(a, 3)); return g; }
function tambah(g, h, c, x, y, z, ry, rx, rz, n) { M.compose(V.set(x, y, z), Q.setFromEuler(EU.set(rx || 0, ry || 0, rz || 0)), S1); g.applyMatrix4(M); warna(g, c); (n ? P.n : P.g).push(g); if (h) { h.applyMatrix4(M); P.h.push(h); } }
const B = (w, h, d, c, x, y, z, ry, rx, rz) => tambah(new T.BoxGeometry(w, h, d), new T.BoxGeometry(w + E * 2, h + E * 2, d + E * 2), c, x, y + h / 2, z, ry, rx, rz);
const F = (w, h, d, c, x, y, z, ry) => tambah(new T.BoxGeometry(w, h, d), null, c, x, y + h / 2, z, ry);
const N = (w, h, d, c, x, y, z, ry) => tambah(new T.BoxGeometry(w, h, d), null, c, x, y + h / 2, z, ry, 0, 0, 1);      // menyala
const NS = (r, c, x, y, z) => tambah(new T.SphereGeometry(r, 8, 6), null, c, x, y, z, 0, 0, 0, 1);
const C = (a, b, h, c, x, y, z, rx, rz, s) => tambah(new T.CylinderGeometry(a, b, h, s || 12), new T.CylinderGeometry(a + E, b + E, h + E * 2, s || 12), c, x, y + h / 2, z, 0, rx, rz);
const S = (r, c, x, y, z, sy) => { const g = new T.SphereGeometry(r, 14, 10), h = new T.SphereGeometry(r + E, 14, 10); if (sy) { g.scale(1, sy, 1); h.scale(1, sy, 1); } tambah(g, h, c, x, y, z); };
function kump(f, x, y, z, ry, induk) { const lama = P; P = { g: [], h: [], n: [], t: [] }; f(); const G = new T.Group(); [['g', mW], ['h', mH], ['n', mN]].forEach(([k, m]) => { if (P[k].length) G.add(new T.Mesh(mergeGeometries(P[k]), m)); }); P.t.forEach((t) => G.add(t)); G.position.set(x || 0, y || 0, z || 0); G.rotation.y = ry || 0; (induk || dunia).add(G); P = lama; return G; }
function teks(w, h, x, y, z, f, ry) { const c = document.createElement('canvas'), s = 110; c.width = Math.round(w * s); c.height = Math.round(h * s); f(c.getContext('2d'), c.width, c.height); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t })); m.position.set(x, y, z); m.rotation.y = ry || 0; P.t.push(m); }
const tulis = (g, t, x, y, s, c) => { g.fillStyle = c; g.font = `800 ${s}px PJS, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); };
const KULIT = ['#d9a97e', '#c98f62', '#e8bd95', '#8d5a38']; let bibit = 7; const rnd = () => (bibit = (bibit * 16807) % 2147483647) / 2147483647; let dunia;
function orangBesar(baju, k, o) { o = o || {}; const y = o.duduk ? .5 : .85; if (!o.duduk) { C(.13, .13, .85, '#2b2f3a', -.14, 0, 0); C(.13, .13, .85, '#2b2f3a', .14, 0, 0); } else { B(.4, .16, .5, '#2b2f3a', 0, .42, .22); } C(.3, .36, .75, baju, 0, y, 0); if (!o.tanpaLengan) { C(.09, .09, .55, baju, -.4, y + .12, .12, -.5); C(.09, .09, .55, baju, .4, y + .12, .12, -.5); } if (o.td) { S(.33, o.td, 0, y + 1, -.03, 1.15); S(.24, KULIT[k], 0, y + 1.02, .13); } else { S(.27, KULIT[k], 0, y + 1, 0, 1.1); S(.275, '#1b1713', 0, y + 1.12, -.06, .8); if (o.songkok) C(.26, .28, .24, '#15151b', 0, y + 1.15, 0); } F(.05, .06, .03, '#111', -.09, y + 1, o.td ? .36 : .27); F(.05, .06, .03, '#111', .09, y + 1, o.td ? .36 : .27); }


const EMAS = '#F2C230';
const TEMA = {
  melayu: { tirai: '#a3254a', pel: '#7a1631', lantai: '#e9dcc0', karpet: '#a3254a', bunga: ['#f7a8b8', '#ffffff', '#e8718a'], sofa: '#ffd98a', bL: '#f3ead2', bP: '#f3ead2', alat: 'kompang', tamu: ['#137a55', '#1f3a93', '#6B3FA0', '#c8573a', '#0b6470', '#8f1d2c'], td: .75, sk: .7 },
  cina: { tirai: '#d7182f', pel: '#8f1020', lantai: '#f0dcc0', karpet: '#c8102e', bunga: ['#ffd43b', '#ff8a8a', '#ffffff'], sofa: '#c8102e', bL: '#8f1020', bP: '#d7182f', alat: 'gendang', tamu: ['#22252e', '#8f1d2c', '#F2B705', '#1f3a93', '#e8a0b4', '#137a55'], td: 0, sk: 0 },
  india: { tirai: '#e07b00', pel: '#8a3b00', lantai: '#f3e0b8', karpet: '#b3123a', bunga: ['#ff9d1f', '#ffd43b', '#ffffff'], sofa: '#b3123a', bL: '#fff6e0', bP: '#b3123a', alat: 'gendang', tamu: ['#6B3FA0', '#137a55', '#e07b00', '#c8102e', '#1f3a93', '#F2B705'], td: 0, sk: 0 },
  dayak: { tirai: '#6b3517', pel: '#3d1d0c', lantai: '#c9a26b', karpet: '#8f1d2c', bunga: ['#ffd43b', '#e4002b', '#ffffff'], sofa: '#a9683a', bL: '#1b1b22', bP: '#c8102e', alat: 'gong', tamu: ['#1b1b22', '#c8102e', '#8a5a2b', '#137a55', '#e9e3cd', '#1f3a93'], td: 0, sk: 0 },
  kdm: { tirai: '#1b1b22', pel: '#0d0d12', lantai: '#d9bd8a', karpet: '#c8102e', bunga: ['#ffd43b', '#e4002b', '#ffffff'], sofa: '#8f1d2c', bL: '#15151b', bP: '#15151b', alat: 'gong', tamu: ['#1b1b22', '#c8102e', '#F2B705', '#1f3a93', '#e9e3cd', '#137a55'], td: 0, sk: 0 },
  lain: { tirai: '#dfe8f5', pel: '#9fb4d6', lantai: '#ece6da', karpet: '#e8a0b4', bunga: ['#f7a8b8', '#ffffff', '#bfe3c8'], sofa: '#9fb4d6', bL: '#22252e', bP: '#ffffff', alat: '', tamu: ['#22252e', '#1f3a93', '#6B3FA0', '#137a55', '#c8573a', '#e8a0b4'], td: 0, sk: 0 }
};
let pasangan = [], tepuk = [], pukul = [], konf = null, aras = 0;
const bunga = (x, y, z, w, s) => { s = s || 1; [[0, 0, 0, .34], [.38, .12, .08, .28], [-.34, .16, .06, .28], [.05, -.3, .1, .26]].forEach(([a, b, c, r], i) => S(r * s, w[i % 3], x + a * s, y + b * s, z + c)); };
/** Pengantin: j 'L' | 'P'. */
function mempelai(j, tm, t, me) {
  const G = new T.Group(), k = KULIT[me.kulit || 0], wP = j === 'P', bj = wP ? t.bP : t.bL, kaki = [], tgn = [], rb = me.rambut || '#1b1713'; dunia.add(G);
  kump(() => {
    C(.3, .36, .75, bj, 0, .85, 0);
    if (wP) { C(.35, tm === 'lain' ? .72 : .5, .86, bj, 0, .05, 0); if (tm === 'cina') { F(.1, .7, .04, EMAS, 0, .85, .34); C(.505, .515, .08, EMAS, 0, .12, 0); } if (tm === 'india') { C(.51, .53, .12, EMAS, 0, .08, 0); B(.2, 1, .05, EMAS, .12, .72, .33, 0, 0, .5); } if (tm === 'melayu') { C(.44, .47, .1, EMAS, 0, .3, 0); C(.37, .39, .09, EMAS, 0, .82, 0); } }
    else if (tm === 'melayu') { C(.375, .41, .36, EMAS, 0, .7, 0); [0, 1, 2].forEach((i) => S(.035, EMAS, 0, 1.2 + i * .15, .34)); } else if (tm === 'cina') { C(.37, .44, .6, bj, 0, .4, 0); [0, 1, 2, 3].forEach((i) => F(.22, .04, .04, EMAS, 0, .95 + i * .16, .34)); } else if (tm === 'india') { C(.37, .42, .62, '#fff6e0', 0, .3, 0); F(.5, .06, .04, EMAS, 0, .32, .4); B(.16, .95, .05, '#b3123a', -.12, .74, .33, 0, 0, -.45); } else if (tm === 'lain') { F(.2, .4, .04, '#ffffff', 0, 1.18, .315); F(.07, .3, .05, '#8f1d2c', 0, 1.2, .33); }
    if (tm === 'dayak') { ['#ffd43b', '#e4002b', '#ffffff', '#1f6fd0', '#ffd43b'].forEach((c, i) => C(.325 + i * .012, .332 + i * .012, .055, c, 0, 1.42 - i * .1, 0)); C(.4, .42, .14, '#dfe5ee', 0, .78, 0); if (wP) [['#ffd43b', .5], ['#1f6fd0', .36], ['#ffffff', .22]].forEach(([c, y]) => C(.47 - y * .12, .48 - y * .12, .07, c, 0, y, 0)); }
    if (tm === 'kdm') { F(.08, .72, .04, EMAS, 0, .86, .34); C(.372, .382, .1, EMAS, 0, .82, 0); C(.385, .395, .05, '#c8102e', 0, .72, 0); C(.315, .325, .06, EMAS, 0, 1.48, 0); if (wP) C(.49, .5, .1, EMAS, 0, .12, 0); }
    /* kepala */
    if (me.tudung) { S(.34, '#ffffff', 0, 1.85, -.03, 1.18); S(.24, k, 0, 1.87, .14); } else { S(.27, k, 0, 1.85, 0, 1.1); S(.275, rb, 0, 1.97, -.06, .8); if (wP) S(.29, rb, 0, 1.77, -.12, 1.15); }
    const fz = me.tudung ? .37 : .27; F(.05, .06, .03, '#111', -.09, 1.84, fz); F(.05, .06, .03, '#111', .09, 1.84, fz); F(.12, .03, .03, '#b03a4a', 0, 1.74, fz);
    if (tm === 'melayu' || tm === 'lain' && wP) { if (wP) { C(.2, .23, .07, EMAS, 0, 2.18, .02); [-.16, -.08, 0, .08, .16].forEach((x, i) => C(.005, .04, i === 2 ? .24 : .15, EMAS, x, 2.24, .1)); } else { C(.27, .29, .17, '#d6a324', 0, 2.02, 0); B(.12, .42, .06, '#d6a324', .13, 2.12, .06, 0, 0, -.45); B(.12, .28, .06, '#F2C230', -.02, 2.14, .1, 0, 0, -.2); } }
    if (tm === 'cina') { if (wP) { S(.15, rb, 0, 2.2, -.06); [-1, 1].forEach((s) => { C(.02, .02, .4, EMAS, s * .16, 2.12, .02, 0, s * -.9); S(.06, '#ff8a8a', s * .2, 2.14, .12); }); } else { C(.24, .27, .13, '#15151b', 0, 2.04, 0); S(.06, '#c8102e', 0, 2.2, 0); } }
    if (tm === 'india') { if (wP) { [-.2, -.1, 0, .1, .2].forEach((x) => S(.07, x ? '#ffffff' : '#ff9d1f', x, 2.13 - Math.abs(x) * .4, .06)); S(.03, '#c8102e', 0, 1.97, .27); } else { S(.31, '#c8102e', 0, 2.06, -.02, .72); S(.06, EMAS, 0, 2.12, .27); B(.05, .22, .04, '#ffffff', 0, 2.18, .22); } }
    if (tm === 'dayak') { C(.27, .28, .13, wP ? '#dfe5ee' : '#a9683a', 0, 2.03, 0); if (wP) [-.2, -.1, 0, .1, .2].forEach((x) => C(.004, .035, .34 - Math.abs(x) * .6, '#dfe5ee', x, 2.14, .1)); else [-.5, -.25, 0, .25, .5].forEach((a, i) => B(.07, .72, .03, i % 2 ? '#ffffff' : '#15151b', a * .32, 2.12, -.16, 0, .22, -a * .6)); }
    if (tm === 'kdm') { if (wP) { C(.24, .26, .08, EMAS, 0, 2.06, 0); [-1, 0, 1].forEach((s) => S(.07, '#e4002b', s * .15, 2.18, .08)); } else { C(.26, .29, .18, '#c8102e', 0, 2.02, 0); B(.34, .3, .05, '#c8102e', 0, 2.14, -.1, 0, 0, .5); F(.4, .04, .04, EMAS, 0, 2.06, .27); } }
  }, 0, 0, 0, 0, G);
  if (wP && (tm === 'melayu' || tm === 'lain')) kump(() => B(.62, 1.25, .05, '#ffffff', 0, .85, -.36, 0, .08), 0, 0, 0, 0, G);
  if (!wP) [-1, 1].forEach((q) => { const x = kump(() => { C(.13, .13, .8, tm === 'india' ? '#fff6e0' : tm === 'melayu' ? bj : '#22252e', 0, -.8, 0); B(.2, .09, .32, '#15151b', 0, -.84, .06); }, .15 * q, .82, 0, 0, G); x.userData.q = q; kaki.push(x); });
  [-1, 1].forEach((q) => { const x = kump(() => { C(.09, .11, .55, bj, 0, -.55, 0); S(.1, k, 0, -.6, 0); if (wP && q > 0) bunga(0, -.62, .16, t.bunga, .42); }, .37 * q, 1.5, 0, 0, G); x.userData.q = q; tgn.push(x); });
  G.userData = { j, kaki, tgn }; pasangan.push(G);
}
function kosong(d) { d.traverse((x) => { if (x.geometry) x.geometry.dispose(); if (x.material && ![mW, mH, mN].includes(x.material)) { if (x.material.map) x.material.map.dispose(); x.material.dispose(); } if (x.isInstancedMesh) x.dispose(); }); }
function bina(m) {
  const tm = TEMA[m.tema] ? m.tema : 'lain', t = TEMA[tm], kg = m.skala === 1; aras = m.skala; if (dunia) { scene.remove(dunia); kosong(dunia); } dunia = new T.Group(); scene.add(dunia); pasangan = []; tepuk = []; pukul = []; bibit = 9;
  scene.background = new T.Color(kg ? '#9fd8f0' : m.skala ? '#3a1b2c' : '#f6ead2');
  /* lantai dan ruang */
  kump(() => {
    if (kg) { F(60, .3, 60, '#5aa552', 0, -.3, 0); for (let i = 0; i < 40; i++) F(.8 + rnd(), .02, .4 + rnd() * .6, '#6bb862', (rnd() - .5) * 40, 0, (rnd() - .5) * 40); F(16, .05, 26, t.lantai, 0, 0, 0); } else { F(24, .3, 32, t.lantai, 0, -.3, 0); for (let i = 0; i < 12; i++) for (let j = 0; j < 16; j++) if ((i + j) % 2) F(2, .01, 2, m.skala ? '#d8c39a' : '#efe0c0', -11 + i * 2, 0, -15 + j * 2); }
    F(2.6, .07, 20, t.karpet, 0, .001, 3.4); [-1.36, 1.36].forEach((x) => F(.1, .08, 20, EMAS, x, .001, 3.4)); B(10, .35, 4.6, t.pel, 0, 0, -8.1); B(8.4, .35, 3.6, t.tirai, 0, .35, -8.5); F(8.2, .05, .1, EMAS, 0, .6, -6.68); F(9.8, .05, .1, EMAS, 0, .25, -5.78);
  });
  /* pelamin */
  kump(() => {
    if (tm === 'india') { [[-3.2, -10], [3.2, -10], [-3.2, -7.2], [3.2, -7.2]].forEach(([x, z]) => { C(.2, .22, 4.4, EMAS, x, .7, z); for (let i = 0; i < 8; i++) S(.2, i % 2 ? '#ff9d1f' : '#ffd43b', x, 1 + i * .55, z + .16); }); B(7.2, .4, 3.6, t.tirai, 0, 5.1, -8.6); B(6, .5, 2.8, '#b3123a', 0, 5.5, -8.6); B(3.4, .6, 1.8, EMAS, 0, 6, -8.6); S(.4, EMAS, 0, 6.95, -8.6); for (let i = 0; i < 13; i++) { const h = .35 + Math.abs(Math.sin(i * .9)) * .55; for (let k = 0; k < Math.ceil(h / .2); k++) S(.12, k % 2 ? '#ff9d1f' : '#ffd43b', -3 + i * .5, 5 - k * .2, -6.75); } B(7, 4.2, .2, '#c2410c', 0, .7, -10.4); }
    else if (tm === 'dayak' || tm === 'kdm') { B(9, 5.4, .3, tm === 'kdm' ? '#c9a26b' : '#8a5a2b', 0, .6, -10.6); for (let i = 0; i < 18; i++) F(.1, 5.3, .1, tm === 'kdm' ? '#a77f4b' : '#6b3f1c', -4.25 + i * .5, .65, -10.4); for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { const w = tm === 'kdm' ? ['#c8102e', '#15151b', EMAS] : ['#e4002b', '#ffd43b', '#15151b']; B(.52, .52, .06, w[(i + j) % 3], -3.6 + i * .9, 1.5 + j * 2.9, -10.32, 0, 0, .785); } [-1, 1].forEach((s) => { C(.24, .3, 5.6, '#5b3010', s * 4.6, .3, -9.9); }); B(10.6, .3, 3.6, '#4a2510', 0, 6.05, -9.6, 0, .3); [-1, 1].forEach((s) => { C(.55, .55, .14, '#d9b13b', s * 3.1, 3.6, -10.1, Math.PI / 2); S(.17, EMAS, s * 3.1, 3.6, -9.95); }); }
    else { B(8.4, 5.2, .3, t.pel, 0, .6, -10.6); C(4.2, 4.2, .3, t.pel, 0, 5.65, -10.6, Math.PI / 2, 0, 30); F(7.2, 5, .2, t.tirai, 0, .6, -10.35); { const g = new T.CylinderGeometry(3.6, 3.6, .2, 40); tambah(g, null, t.tirai, 0, 5.6, -10.35, 0, Math.PI / 2, 0); } for (let i = 0; i < 9; i++) F(.09, 5.2, .06, i % 2 ? EMAS : t.pel, -3.2 + i * .8, .65, -10.22);
      const n = 15; for (let i = 0; i <= n; i++) { const a = Math.PI * i / n; bunga(Math.cos(a) * 4.05, 5.6 + Math.sin(a) * 4, -10.1, t.bunga, .85); } [1.2, 2.6, 4].forEach((y) => [-1, 1].forEach((s) => bunga(s * 4.05, y, -10.1, t.bunga, .8)));
      if (tm === 'cina') { C(1.15, 1.15, .12, EMAS, 0, 5.2, -10.1, Math.PI / 2, 0, 30); C(.95, .95, .16, '#c8102e', 0, 5.2, -10.08, Math.PI / 2, 0, 30); [-1, 1].forEach((s) => { F(.5, .09, .06, EMAS, s * .3, 5.72, -9.96); F(.09, .42, .06, EMAS, s * .3, 5.62, -9.96); F(.42, .34, .05, EMAS, s * .3, 5.2, -9.97); F(.24, .16, .08, '#c8102e', s * .3, 5.29, -9.97); F(.5, .08, .06, EMAS, s * .3, 5.03, -9.96); F(.36, .28, .05, EMAS, s * .3, 4.66, -9.97); F(.2, .13, .08, '#c8102e', s * .3, 4.74, -9.97); }); } }
    B(3.1, .55, 1, t.sofa, 0, .7, -8.9); B(3.3, 1.5, .28, t.sofa, 0, .7, -9.5); [-1.65, 1.65].forEach((x) => { B(.3, .95, 1.1, t.sofa, x, .7, -8.9); S(.17, EMAS, x, 1.72, -8.5); }); B(3.3, .1, .32, EMAS, 0, 2.2, -9.5);
    [-1, 1].forEach((s) => { C(.36, .24, .7, EMAS, s * 2.9, .7, -7.6); bunga(s * 2.9, 1.7, -7.6, t.bunga, 1.1); if (tm === 'melayu') { C(.03, .03, 1.1, EMAS, s * 2.25, .7, -7.3); for (let i = 0; i < 3; i++) C(.34 - i * .09, .36 - i * .09, .1, i % 2 ? '#fff' : EMAS, s * 2.25, 1.3 + i * .22, -7.3); S(.1, '#e8718a', s * 2.25, 2.02, -7.3); } });
  });
  /* suasana ikut skala */
  if (kg) { kump(() => { [-6.8, 6.8].forEach((x) => [-5, 1, 7, 12].forEach((z) => C(.08, .08, 5.2, '#ffffff', x, 0, z))); for (let i = 0; i < 10; i++) { const c = i % 2 ? '#ffffff' : t.karpet === '#ffffff' ? '#9fb4d6' : t.karpet; [-1, 1].forEach((s) => B(7.3, .07, 1.72, c, s * 3.5, 5.75, -4.2 + i * 1.72, 0, 0, s * -.2)); } [[-11, -9], [11, -10], [-12, 3], [12, 2]].forEach(([x, z]) => { C(.16, .26, 5.4, '#8a5a2b', x, 0, z); for (let i = 0; i < 7; i++) B(2.4, .1, .5, i % 2 ? '#2f8f4e' : '#3aa65c', x + Math.cos(i * .9) * 1.05, 5.3, z + Math.sin(i * .9) * 1.05, -i * .9, 0, -.32); }); });
    kump(() => { [-1.4, 1.4].forEach((a) => [-1, 1].forEach((b) => C(.12, .12, 1, '#5f3319', a * 1.3, 0, b))); B(5, 2.2, 3, '#b0713f', 0, 1, 0); B(5.8, .2, 2.3, '#7a2f22', 0, 3.6, .95, 0, .6); B(5.8, .2, 2.3, '#7a2f22', 0, 3.6, -.95, 0, -.6); F(.9, 1.2, .06, '#ffe9a0', -1.2, 1.4, 1.52); F(.9, 1.7, .06, '#5f3319', .9, 1, 1.52); }, -12.5, 0, -14, .5); }
  else { kump(() => { B(24, 10, .4, m.skala ? '#f4ecda' : '#fffaf0', 0, 0, -12); [-11.8, 11.8].forEach((x) => B(.4, 10, 30, m.skala ? '#efe3c8' : '#fbf1dc', x, 0, 2)); if (m.skala) [-8, 8].forEach((x) => [-9, -3.5, 2, 7.5].forEach((z) => { C(.4, .48, 9, '#fffaf0', x, 0, z); B(1.2, .4, 1.2, EMAS, x, 0, z); bunga(x, 5.4, z + .5, t.bunga, .9); })); else [-8.5, 8.5].forEach((x) => { B(2.2, 3, .1, '#bfe3f5', x, 2.2, -11.7); B(.1, 3, .14, '#ffffff', x, 2.2, -11.65); }); });
    if (m.skala) [2.8, -3.4].forEach((z) => kump(() => { C(.04, .04, 1.4, '#d9b13b', 0, .3, 0); C(1.3, 1, .16, '#d9b13b', 0, .2, 0, 0, 0, 20); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; NS(.16, '#fff6c9', Math.cos(a) * 1.2, .5, Math.sin(a) * 1.2); } }, 0, 7.4, z)); }
  if (tm === 'cina') kump(() => [-5.2, 5.2].forEach((x) => [-6.4, -1, 4.4].forEach((z) => { C(.02, .02, 1, '#111', x, 5, z); S(.5, '#d7182f', x, 4.6, z, .85); C(.26, .26, .1, EMAS, x, 4.98, z); C(.26, .26, .1, EMAS, x, 4.12, z); C(.05, .02, .4, EMAS, x, 3.72, z); })));
  /* tetamu */
  const TD = [EMAS, '#f8fafc', '#e8a0b4', '#7fc6b0', '#c9b6f2'], br = [3, 5, 6][m.skala], lj = [1, 2, 2][m.skala];
  [-1, 1].forEach((s) => { for (let r = 0; r < br; r++) for (let k = 0; k < lj; k++) { const x = s * (2.9 + k * 1.45), z = -3 + r * 1.8, j = Math.floor(rnd() * 12), wn = (j + k + r) % 2, bj = t.tamu[(j + r) % 6]; const g = kump(() => { B(.75, .12, .7, kg ? '#e4002b' : '#d9b13b', 0, .3, 0); B(.75, .85, .12, kg ? '#e4002b' : '#d9b13b', 0, .42, -.36); orangBesar(bj, j % 4, { duduk: 1, tanpaLengan: 1, panjang: wn, td: wn && rnd() < t.td ? TD[j % 5] : null, songkok: !wn && rnd() < t.sk }); }, x, 0, z, -s * .75 + Math.PI); [-1, 1].forEach((q) => { const a = kump(() => { C(.08, .08, .5, bj, 0, -.25, .22, -1.1); S(.1, KULIT[j % 4], 0, .12, .5); }, .28 * q, 1.05, .12, 0, g); a.userData.q = q; a.userData.f = rnd() * 6; tepuk.push(a); }); } });
  /* pemuzik di pintu masuk */
  if (m.skala && t.alat) [-1, 1].forEach((s) => { for (let i = 0; i < 3; i++) { const z = 8.4 + i * 1.5, x = s * 2.5, g = kump(() => { orangBesar(t.alat === 'kompang' ? '#ffffff' : t.bL === '#fff6e0' ? '#e07b00' : '#c8102e', i, { tanpaLengan: 1, songkok: t.sk > 0 }); if (t.alat === 'kompang') { C(.4, .36, .14, '#fff8e3', -.3, 1.28, .42, Math.PI / 2 - .2); C(.42, .42, .06, '#8a5a2b', -.3, 1.32, .36, Math.PI / 2 - .2); } else if (t.alat === 'gendang') { C(.42, .34, .7, '#c8102e', 0, .75, .7); C(.44, .44, .06, '#fff8e3', 0, 1.45, .7); C(.43, .43, .05, EMAS, 0, 1.38, .7); } else { [-.55, .55].forEach((a) => C(.05, .05, 1.7, '#5b3010', a, 0, .75)); C(.05, .05, 1.2, '#5b3010', 0, 1.1, .75, 0, Math.PI / 2); C(.42, .42, .1, '#d9b13b', 0, .95, .75, Math.PI / 2); S(.12, EMAS, 0, 1, .84); } }, x, 0, z, -s * 1.15); [-1, 1].forEach((q) => { const a = kump(() => { C(.08, .08, .5, '#ffffff', 0, -.25, .22, -1.1); S(.1, KULIT[i], 0, .12, .5); }, .3 * q, 1.25, .12, 0, g); a.userData.q = q; a.userData.f = i * .15; pukul.push(a); }); } });
  mempelai('L', tm, t, m.L); mempelai('P', tm, t, m.P);
  const n = [120, 260, 420][m.skala]; konf = new T.InstancedMesh(new T.PlaneGeometry(.18, .14), new T.MeshBasicMaterial({ side: T.DoubleSide }), n); konf.userData.d = [...Array(n)].map(() => [(rnd() - .5) * 11, rnd() * 9, -9.6 + rnd() * 9, rnd() * 6.28, .6 + rnd() * .8]); const c = new T.Color(); for (let i = 0; i < n; i++) konf.setColorAt(i, c.set([t.bunga[0], t.bunga[1], t.bunga[2], '#FFE45C'][i % 4])); konf.visible = false; konf.frustumCulled = false; dunia.add(konf);
}
/* ---- garis masa (saat) ---- */
const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, JALAN = 4.2, DUDUK = 5.6, KAD = 7.6; let mt = 0, sudah = false; const A = new T.Vector3(), Bv = new T.Vector3();
function kam(p, q, f) { cam.position.copy(p); cam.fov = f; cam.updateProjectionMatrix(); cam.lookAt(q); }
function babak(t, u) {
  const j = Math.min(1, t / JALAN), z = 9.5 - j * 16.7, y = z > -5.7 ? 0 : z > -6.6 ? .35 : .7, jl = t < JALAN ? 1 : 0, ps = ease((t - JALAN) / .6), dd = ease((t - JALAN - .5) / .7);
  pasangan.forEach((G) => { const s = G.userData.j === 'L' ? 1 : -1; G.position.set(s * (.48 + dd * .14), y + jl * Math.abs(Math.sin(t * 6)) * .035 - dd * .27, z - dd * 1.38); G.rotation.y = Math.PI * (1 - ps);
    G.userData.kaki.forEach((k) => { k.rotation.x = jl * Math.sin(t * 6) * .42 * k.userData.q - dd * 1.45; }); G.userData.tgn.forEach((k) => { const q = k.userData.q; k.rotation.x = -jl * Math.sin(t * 6) * .2 * q - dd * .75; k.rotation.z = q * .15; if (t > KAD && s * q < 0) { k.rotation.x = -dd * .75 - (.5 + .5 * Math.sin(u * 1.4)) * .1; } }); });
  tepuk.forEach((g) => { g.rotation.y = -g.userData.q * (t > DUDUK ? .32 + .3 * Math.abs(Math.sin(u * 9 + g.userData.f)) : .1); }); pukul.forEach((g) => { g.rotation.x = Math.abs(Math.sin(u * 7 + g.userData.f + g.userData.q)) * -.5 + .1; });
  konf.visible = t > DUDUK && !lembut; if (konf.visible) { konf.userData.d.forEach((d, i) => { const yy = ((d[1] - (t - KAD) * d[4] * 1.1) % 9 + 9) % 9; M.compose(V.set(d[0] + Math.sin(u * 1.2 + d[3]) * .3, yy, d[2]), Q.setFromEuler(EU.set(u * 1.6 + d[3], u + d[3], 0)), S1); konf.setMatrixAt(i, M); }); konf.instanceMatrix.needsUpdate = true; }
  if (bebas) return; const tegak = cam.aspect < 1, kf = tegak ? 1.3 : 1;
  if (t < 2.4) { const k = t / 2.4; kam(A.set(2.2 - k, 2.6 + k * .5, z - 5.2 * kf + k), Bv.set(0, 1.4, z), 42); } else if (t < JALAN + .3) { const k = ease((t - 2.4) / 1.8); kam(A.set(-1.8 + k * 1.2, 3.4, z + 6.4 * kf), Bv.set(0, 1.9 + k * .4, z - 4), 44); } else { const k = ease((t - JALAN - .3) / 2.6); kam(A.set((1 - k) * 2.4, 3.1 - k * .3, -8.4 + (7.2 + k * 1.6) * kf), Bv.set(0, 2.25 + (tegak ? .5 : .3) * k, -8.6), tegak ? 48 : 40); }
}
/* ---- lukis ---- */
let bebas = false, ctl = null, perlu = false, lalu = 0, sel = [], ada = false, sr = false; const api = { fps: 0 };
function lepas() { if (bebas) return; bebas = true; ctl = new OrbitControls(cam, kanvas); ctl.target.set(0, 2.3, -8.6); ctl.enablePan = false; ctl.minDistance = 4; ctl.maxDistance = 19; ctl.minPolarAngle = .5; ctl.maxPolarAngle = 1.52; ctl.minAzimuthAngle = -1.25; ctl.maxAzimuthAngle = 1.25; ctl.update(); ctl.addEventListener('change', minta); }
function minta() { if (!perlu && !mati && ada) { perlu = true; requestAnimationFrame(bingkai); } }
function bingkai(n) { perlu = false; if (mati) return; const j = n - lalu; lalu = n; if (j > 0 && j < 400) { sel.push(j); if (sel.length >= 24) { const f = 1000 * sel.length / sel.reduce((a, b) => a + b, 0); sel = []; api.fps = Math.round(f); if (f < 45 && nisbah > 1) { nisbah = Math.max(1, nisbah - .25); renderer.setPixelRatio(nisbah); } else if (f < 12 && nisbah <= 1) { if (++perlahan === 2 && o.perlahan) { o.perlahan(api.fps); if (mati) return; } } else perlahan = 0; } } else sel = [];
  mt += Math.min(.05, Math.max(0, j / 1000)); lukis(); if (!mati && !document.hidden && !(lembut && sudah)) minta(); }
function lukis() { babak(mt, mt); renderer.render(scene, cam); if (mt > DUDUK && !sr) { sr = true; if (o.sorak) o.sorak(); } if (mt >= KAD && !sudah) { sudah = true; lepas(); o.kad(); } }
function saiz() { const r = bekas.getBoundingClientRect(); if (mati || !r.width || !r.height) return; renderer.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); if (ada) { babak(mt, mt); renderer.render(scene, cam); } }
const ro = new ResizeObserver(saiz); ro.observe(bekas); saiz(); document.addEventListener('visibilitychange', minta);
kanvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!mati && o.hilang) o.hilang(); });
return Object.assign(api, { pasang: (m) => { bina(m); mt = lembut ? KAD : 0; sudah = sr = false; ada = true; lalu = 0; minta(); }, langkau: () => { if (mt < KAD) { mt = KAD; minta(); } }, ke: (t) => { mt = t; minta(); }, masa: () => mt,
  gambar: () => { babak(mt, mt); renderer.render(scene, cam); return kanvas.toDataURL('image/jpeg', .9); },
  mati: () => { mati = true; ro.disconnect(); if (ctl) ctl.dispose(); document.removeEventListener('visibilitychange', minta); if (dunia) kosong(dunia); [mW, mH, mN, grad].forEach((x) => x.dispose()); renderer.dispose(); } });
}
